import { AuthService } from "../services/AuthService.js";
import { UserRepositoryPg } from "../repositories/UserRepository.js";
import { BookService } from "../services/BookService.js";
import { BookRepositoryPg } from "../repositories/BookRepository.js";
import { LoanService } from "../services/LoanService.js";
import { LoanRepositoryPg } from "../repositories/LoanRepository.js";

export const makeAuthService = () => new AuthService(new UserRepositoryPg());
export const makeBookService = () => new BookService(new BookRepositoryPg());
export const makeLoanService = () => new LoanService(new LoanRepositoryPg(), new BookRepositoryPg());
