// server/utils/cleanup.js
const Application = require('../models/Application');

// ✅ Manual cleanup function (for immediate cleanup or debugging)
const cleanupRejectedApplications = async () => {
  try {
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    const result = await Application.deleteMany({
      status: 'rejected',
      updatedAt: { $lt: thirtyDaysAgo },
    });

    console.log(`🧹 Cleaned up ${result.deletedCount} rejected applications`);
    return result.deletedCount;
  } catch (error) {
    console.error('Cleanup error:', error);
    throw error;
  }
};

// ✅ Schedule daily cleanup safely (never crashes the server on transient DB errors)
const scheduleDailyCleanup = () => {
  const now = new Date();
  const nextRun = new Date(now);
  nextRun.setHours(2, 0, 0, 0);

  if (now >= nextRun) {
    nextRun.setDate(nextRun.getDate() + 1);
  }

  const delay = Math.max(1000, nextRun.getTime() - now.getTime());

  const timer = setTimeout(async () => {
    try {
      await cleanupRejectedApplications();
    } catch (err) {
      console.error('⚠️ Scheduled daily cleanup failed (server kept alive):', err?.message || err);
    } finally {
      scheduleDailyCleanup();
    }
  }, delay);

  if (typeof timer.unref === 'function') {
    timer.unref();
  }
};

module.exports = { cleanupRejectedApplications, scheduleDailyCleanup };
