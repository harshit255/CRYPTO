import { User, LoginCredentials, RegisterCredentials } from '@/types/user';

class UserStorage {
  private readonly STORAGE_KEY = 'digital_gleam_users';
  private readonly CURRENT_USER_KEY = 'digital_gleam_current_user';

  // Get all users from storage
  private getUsers(): User[] {
    try {
      const usersData = localStorage.getItem(this.STORAGE_KEY);
      return usersData ? JSON.parse(usersData) : [];
    } catch (error) {
      console.error('Error reading users from storage:', error);
      return [];
    }
  }

  // Save all users to storage
  private saveUsers(users: User[]): void {
    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(users, null, 2));
    } catch (error) {
      console.error('Error saving users to storage:', error);
    }
  }

  // Get current user from storage
  getCurrentUser(): User | null {
    try {
      const userData = localStorage.getItem(this.CURRENT_USER_KEY);
      return userData ? JSON.parse(userData) : null;
    } catch (error) {
      console.error('Error reading current user from storage:', error);
      return null;
    }
  }

  // Save current user to storage
  private saveCurrentUser(user: User | null): void {
    try {
      if (user) {
        localStorage.setItem(this.CURRENT_USER_KEY, JSON.stringify(user));
      } else {
        localStorage.removeItem(this.CURRENT_USER_KEY);
      }
    } catch (error) {
      console.error('Error saving current user to storage:', error);
    }
  }

  // Check if username exists
  private isUsernameExists(username: string): boolean {
    const users = this.getUsers();
    return users.some(user => user.username.toLowerCase() === username.toLowerCase());
  }

  // Check if email exists
  private isEmailExists(email: string): boolean {
    const users = this.getUsers();
    return users.some(user => user.email.toLowerCase() === email.toLowerCase());
  }

  // Register a new user
  register(credentials: RegisterCredentials): Promise<boolean> {
    return new Promise((resolve) => {
      try {
        // Validation
        if (credentials.password !== credentials.confirmPassword) {
          resolve(false);
          return;
        }

        if (this.isUsernameExists(credentials.username)) {
          resolve(false);
          return;
        }

        if (this.isEmailExists(credentials.email)) {
          resolve(false);
          return;
        }

        // Create new user
        const newUser: User = {
          id: this.generateId(),
          username: credentials.username,
          email: credentials.email,
          password: credentials.password, // In production, hash this password
          createdAt: new Date().toISOString(),
          lastLogin: new Date().toISOString(),
        };

        // Add to storage
        const users = this.getUsers();
        users.push(newUser);
        this.saveUsers(users);

        // Set as current user
        this.saveCurrentUser(newUser);

        resolve(true);
      } catch (error) {
        console.error('Error during registration:', error);
        resolve(false);
      }
    });
  }

  // Login user
  login(credentials: LoginCredentials): Promise<boolean> {
    return new Promise((resolve) => {
      try {
        const users = this.getUsers();
        const user = users.find(
          u => u.username.toLowerCase() === credentials.username.toLowerCase() &&
               u.password === credentials.password
        );

        if (user) {
          // Update last login
          user.lastLogin = new Date().toISOString();
          this.saveUsers(users);
          this.saveCurrentUser(user);
          resolve(true);
        } else {
          resolve(false);
        }
      } catch (error) {
        console.error('Error during login:', error);
        resolve(false);
      }
    });
  }

  // Logout user
  logout(): void {
    this.saveCurrentUser(null);
  }

  // Generate unique ID
  private generateId(): string {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  }

  // Export users data (for backup purposes)
  exportUsers(): string {
    try {
      const users = this.getUsers();
      return JSON.stringify(users, null, 2);
    } catch (error) {
      console.error('Error exporting users:', error);
      return '[]';
    }
  }

  // Import users data (for restore purposes)
  importUsers(data: string): boolean {
    try {
      const users = JSON.parse(data);
      if (Array.isArray(users)) {
        this.saveUsers(users);
        return true;
      }
      return false;
    } catch (error) {
      console.error('Error importing users:', error);
      return false;
    }
  }
}

export const userStorage = new UserStorage();
