import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

export class AuthService {
  constructor(usersRepo) { this.users = usersRepo; }

  async register({ name, email, password }) {
    const existing = await this.users.findByEmail(email);
    if (existing) throw new Error('E-mail já cadastrado');
    const hash = await bcrypt.hash(password, 10);
    const user = await this.users.create({ name, email, passwordHash: hash });
    return { id: user.id, name: user.name, email: user.email };
  }

  async login({ email, password }) {
    const user = await this.users.findByEmail(email);
    if (!user) throw new Error('Credenciais inválidas');
    const ok = await bcrypt.compare(password, user.password_hash);
    if (!ok) throw new Error('Credenciais inválidas');
    const token = jwt.sign(
      { sub: user.id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES || '2h' }
    );
    return { token };
  }
}
