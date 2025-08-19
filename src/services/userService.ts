import * as bcrypt from 'bcryptjs';
import db from '../helpers/databaseHelper';
import { User, LoginCredentials, AuthResponse } from '../types/userTypes';
import { UserWithRole } from '../types/roleTypes';

export class UserService {
  static async login(credentials: LoginCredentials): Promise<AuthResponse> {
    return new Promise((resolve, reject) => {
      const query = `
        SELECT 
          u.id, u.username, u.password, u.last_login, u.role_id,
          r.name as role_name
        FROM users u
        LEFT JOIN user_roles r ON u.role_id = r.id
        WHERE u.username = ?
      `;
      
      db.get(query, [credentials.username], async (err, row: any) => {
        if (err) {
          reject({ success: false, message: 'Database error' });
          return;
        }

        if (!row) {
          resolve({ success: false, message: 'User not found' });
          return;
        }

        const match = await bcrypt.compare(credentials.password, row.password);
        if (match) {
          db.run(
            'UPDATE users SET last_login = DATETIME("now") WHERE id = ?',
            [row.id]
          );
          resolve({ 
            success: true, 
            username: row.username,
            role: row.role_name || 'Staff'
          });
        } else {
          resolve({ success: false, message: 'Invalid password' });
        }
      });
    });
  }

  static async register(credentials: LoginCredentials): Promise<AuthResponse> {
    const hashedPassword = await bcrypt.hash(credentials.password, 10);
    
    return new Promise((resolve, reject) => {
      if (credentials.username == ''){
        resolve({ success: false, message: 'Please input username'})
        return;
      }
      if (credentials.password == ''){
        resolve({ success: false, message: 'Please input password'})
        return;
      }
      db.run(
        'INSERT INTO users (username, password) VALUES (?, ?)',
        [credentials.username, hashedPassword],
        (err) => {
          if (err) {
            resolve({ success: false, message: 'Username already exists' });
            return;
          }
          resolve({ success: true, message: 'User registered successfully' });
        }
      );
    });
  }

  // Get all users with their role information
  static getAllUsersWithRoles(): Promise<UserWithRole[]> {
    return new Promise((resolve, reject) => {
      const query = `
        SELECT 
          u.id, u.username, u.last_login, u.role_id,
          r.id as role_id, r.name as role_name, r.description as role_description,
          r.created_at as role_created_at, r.updated_at as role_updated_at
        FROM users u
        LEFT JOIN user_roles r ON u.role_id = r.id
        ORDER BY u.username
      `;
      
      db.all(query, (err, rows: any[]) => {
        if (err) {
          reject(err);
        } else {
          const users: UserWithRole[] = rows.map(row => ({
            id: row.id,
            username: row.username,
            last_login: row.last_login,
            role_id: row.role_id,
            role: row.role_id ? {
              id: row.role_id,
              name: row.role_name,
              description: row.role_description,
              created_at: row.role_created_at,
              updated_at: row.role_updated_at
            } : undefined
          }));
          resolve(users);
        }
      });
    });
  }

  // Get users with a specific role
  static getUsersByRole(roleName: string): Promise<UserWithRole[]> {
    return new Promise((resolve, reject) => {
      const query = `
        SELECT 
          u.id, u.username, u.last_login, u.role_id,
          r.id as role_id, r.name as role_name, r.description as role_description,
          r.created_at as role_created_at, r.updated_at as role_updated_at
        FROM users u
        INNER JOIN user_roles r ON u.role_id = r.id
        WHERE r.name = ?
        ORDER BY u.username
      `;
      
      db.all(query, [roleName], (err, rows: any[]) => {
        if (err) {
          reject(err);
        } else {
          const users: UserWithRole[] = rows.map(row => ({
            id: row.id,
            username: row.username,
            last_login: row.last_login,
            role_id: row.role_id,
            role: {
              id: row.role_id,
              name: row.role_name,
              description: row.role_description,
              created_at: row.role_created_at,
              updated_at: row.role_updated_at
            }
          }));
          resolve(users);
        }
      });
    });
  }

  // Delete a user
  static deleteUser(userId: number): Promise<void> {
    return new Promise((resolve, reject) => {
      db.run('DELETE FROM users WHERE id = ?', [userId], function(err) {
        if (err) {
          reject(err);
        } else if (this.changes === 0) {
          reject(new Error('User not found'));
        } else {
          resolve();
        }
      });
    });
  }
}