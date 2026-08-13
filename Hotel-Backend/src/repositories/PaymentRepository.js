import BaseRepository from './BaseRepository.js';
import Payment from '../models/Payment.js';

class PaymentRepository extends BaseRepository {
  constructor() {
    super(Payment);
  }

  async findByTransactionId(transactionId) {
    return await this.model.findOne({ transactionId });
  }

  async findPaymentsByUser(userId) {
    return await this.model.find({ user: userId }).sort('-createdAt');
  }
}

export default new PaymentRepository();
