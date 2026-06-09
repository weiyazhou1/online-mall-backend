const User = require('../models/User');

// 获取用户信息
exports.getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ message: '用户不存在' });
    }
    res.status(200).json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 更新用户信息
exports.updateProfile = async (req, res) => {
  try {
    const { username, phone, address } = req.body;

    const user = await User.findByIdAndUpdate(
      req.user.id,
      { username, phone, address },
      { new: true }
    );

    res.status(200).json({ message: '用户信息更新成功', user });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 修改密码
exports.changePassword = async (req, res) => {
  try {
    const { oldPassword, newPassword } = req.body;

    const user = await User.findById(req.user.id).select('+password');
    const isPasswordCorrect = await user.matchPassword(oldPassword);

    if (!isPasswordCorrect) {
      return res.status(401).json({ message: '旧密码错误' });
    }

    user.password = newPassword;
    await user.save();

    res.status(200).json({ message: '密码修改成功' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
