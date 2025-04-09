const Task = require('../models/Task');

exports.getPerformanceStats = async (req, res) => {
  const userId = req.user._id;

  try {
    const tasks = await Task.find({ user: userId });

    const totalTasks = tasks.length;
    const completedTasks = tasks.filter(t => t.status === 'completed');

    const completedCount = completedTasks.length;
    const totalExpected = completedTasks.reduce((sum, t) => sum + (t.expectedTime || 0), 0);
    const totalActual = completedTasks.reduce((sum, t) => sum + (t.actualTime || 0), 0);

    const averageExpected = completedCount ? (totalExpected / completedCount).toFixed(2) : 0;
    const averageActual = completedCount ? (totalActual / completedCount).toFixed(2) : 0;

    const timeDifference = (averageActual - averageExpected).toFixed(2);

    let feedback = 'neutral';
    if (timeDifference < 0) feedback = 'positive';
    if (timeDifference > 0) feedback = 'negative';

    res.json({
      totalTasks,
      completedCount,
      averageExpected: Number(averageExpected),
      averageActual: Number(averageActual),
      timeDifference: Number(timeDifference),
      feedback
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: 'Something went wrong' });
  }
};
