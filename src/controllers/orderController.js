const Order = require('../models/Order');
const Cart = require('../models/Cart');

// 创建订单
exports.createOrder = async (req, res) => {
  try {
    const { shippingAddress } = req.body;

    const cart = await Cart.findOne({ userId: req.user.id }).populate('items.productId');
    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ message: '购物车为空' });
    }

    const order = new Order({
      userId: req.user.id,
      items: cart.items.map(item => ({
        productId: item.productId._id,
        name: item.productId.name,
        price: item.price,
        quantity: item.quantity,
        image: item.productId.image
      })),
      totalPrice: cart.totalPrice,
      shippingAddress
    });

    await order.save();

    // 清空购物车
    cart.items = [];
    cart.totalPrice = 0;
    await cart.save();

    res.status(201).json({ message: '订单创建成功', order });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 获取用户订单
exports.getUserOrders = async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.user.id }).sort({ createdAt: -1 });
    res.status(200).json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 获取订单详情
exports.getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) {
      return res.status(404).json({ message: '订单不存在' });
    }

    if (order.userId.toString() !== req.user.id) {
      return res.status(403).json({ message: '无权访问此订单' });
    }

    res.status(200).json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 更新订单状态
exports.updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!order) {
      return res.status(404).json({ message: '订单不存在' });
    }

    res.status(200).json({ message: '订单状态更新成功', order });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 取消订单
exports.cancelOrder = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) {
      return res.status(404).json({ message: '订单不存在' });
    }

    if (order.userId.toString() !== req.user.id) {
      return res.status(403).json({ message: '无权取消此订单' });
    }

    if (order.status !== 'pending') {
      return res.status(400).json({ message: '只能取消待处理订单' });
    }

    order.status = 'cancelled';
    await order.save();

    res.status(200).json({ message: '订单已取消', order });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
