const jwt = require('jsonwebtoken');
const User = require('../models/User');

const JWT_SECRET = process.env.JWT_SECRET || 'changeme_in_production';
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '7d';

// 회원가입
exports.register = async (req, res) => {
  try {
    const { password, email, name, agreements } = req.body;

    if (!password || !email || !name) {
      return res.status(400).json({ message: '이름, 이메일, 비밀번호는 필수 항목입니다.' });
    }

    if (!agreements?.termsOfService || !agreements?.privacyPolicy) {
      return res.status(400).json({ message: '이용약관 및 개인정보 처리방침 동의는 필수입니다.' });
    }

    const existingEmail = await User.findOne({ email: email.toLowerCase() });
    if (existingEmail) {
      return res.status(409).json({ message: '이미 사용 중인 이메일입니다.' });
    }

    // role은 클라이언트 입력을 무시하고 항상 'customer'로 고정
    const user = new User({ password, email, name, agreements, role: 'customer' });
    await user.save();

    return res.status(201).json({ message: '회원가입이 완료되었습니다.' });
  } catch (err) {
    if (err.name === 'ValidationError') {
      const message = Object.values(err.errors)[0].message;
      return res.status(400).json({ message });
    }
    console.error('회원가입 오류:', err);
    return res.status(500).json({ message: '서버 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.' });
  }
};

// 로그인 — email을 식별자로 사용
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: '이메일과 비밀번호를 입력해 주세요.' });
    }

    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user) {
      return res.status(401).json({ message: '이메일 또는 비밀번호가 올바르지 않습니다.' });
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({ message: '이메일 또는 비밀번호가 올바르지 않습니다.' });
    }

    const token = jwt.sign(
      { id: user._id, email: user.email, role: user.role },
      JWT_SECRET,
      { expiresIn: JWT_EXPIRES_IN }
    );

    return res.status(200).json({
      message: '로그인에 성공했습니다.',
      token,
      user: {
        email: user.email,
        name: user.name,
        role: user.role,
      },
    });
  } catch (err) {
    console.error('로그인 오류:', err);
    return res.status(500).json({ message: '서버 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.' });
  }
};
