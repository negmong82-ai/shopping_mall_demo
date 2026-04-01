const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const SALT_ROUNDS = 12;

const userSchema = new mongoose.Schema(
  {
    // userId 제거 — email을 로그인 식별자로 사용
    password: {
      type: String,
      required: [true, '비밀번호는 필수 항목입니다.'],
      minlength: [8, '비밀번호는 최소 8자 이상이어야 합니다.'],
    },
    email: {
      type: String,
      required: [true, '이메일은 필수 항목입니다.'],
      unique: true,
      trim: true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, '올바른 이메일 형식이 아닙니다.'],
    },
    name: {
      type: String,
      required: [true, '이름은 필수 항목입니다.'],
      trim: true,
      maxlength: [50, '이름은 최대 50자까지 가능합니다.'],
    },
    // address는 가입 폼에서 수집하지 않으나 마이페이지 등에서 활용할 수 있도록 스키마 유지
    address: {
      postcode:      { type: String, default: '' },
      address:       { type: String, default: '' },
      detailAddress: { type: String, default: '' },
      extraAddress:  { type: String, default: '' },
    },
    agreements: {
      termsOfService: {
        type: Boolean,
        required: [true, '이용약관 동의는 필수입니다.'],
      },
      privacyPolicy: {
        type: Boolean,
        required: [true, '개인정보 처리방침 동의는 필수입니다.'],
      },
        // marketingEmail + marketingSms → marketing 하나로 통합
      marketing: { type: Boolean, default: false },
    },
    role: {
      type: String,
      enum: {
        values: ['customer', 'admin'],
        message: '유효하지 않은 권한입니다.',
      },
      default: 'customer',
    },
  },
  {
    timestamps: true,
  }
);

// 비밀번호 저장 전 bcrypt 해싱 (Mongoose 7+ async 훅은 next 없이 사용)
userSchema.pre('save', async function () {
  if (!this.isModified('password')) return;
  this.password = await bcrypt.hash(this.password, SALT_ROUNDS);
});

// 비밀번호 검증 인스턴스 메서드
userSchema.methods.comparePassword = async function (candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

module.exports = mongoose.model('User', userSchema);
