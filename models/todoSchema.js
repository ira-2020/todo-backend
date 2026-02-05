const mongoose = require('mongoose');

const todoSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, '할일 제목은 필수입니다.'],
    trim: true,
    maxlength: [200, '제목은 200자 이하여야 합니다.']
  },
  description: {
    type: String,
    trim: true,
    maxlength: [1000, '설명은 1000자 이하여야 합니다.']
  },
  priority: {
    type: String,
    enum: ['low', 'medium', 'high'],
    default: 'medium'
  },
  dueDate: {
    type: Date
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true // createdAt과 updatedAt을 자동으로 관리
});

// updatedAt을 저장 전에 자동으로 업데이트
todoSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

// 인덱스 추가 (검색 성능 향상)
todoSchema.index({ createdAt: -1 });
todoSchema.index({ priority: 1 });

module.exports = todoSchema;
