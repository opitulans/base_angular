import { Component, inject, signal } from '@angular/core';
import { UserForm } from '../../components/user-form/user-form';
import { UsersApiService } from '../../core/services/api/users-api';
import { UsersState } from '../../state/users/users.state';
import { User } from '../../models/users/user';
import { firstValueFrom } from 'rxjs';

@Component({
  selector: 'app-users-page',
  imports: [UserForm],
  templateUrl: './users-page.html',
  styleUrl: './users-page.scss',
})
export class UsersPage {
  private usersApi = inject(UsersApiService);

  usersState = inject(UsersState);

  editingUser = signal<User | null>(null);

  constructor() {
    this.loadUsers();
  }

  async loadUsers() {
    try {
      this.usersState.isLoading.set(true);
      const users = await firstValueFrom(this.usersApi.findAll());
      this.usersState.setUsers(users);
    } catch (error) {
      this.usersState.error.set('Error loading users');
    } finally {
      this.usersState.isLoading.set(false);
    }
  }

  async createUser(data: any) {
    try {
      const user = await firstValueFrom(
        this.usersApi.create({
          name: data.name!,
          lastName: data.lastName!,
          username: data.username!,
          password: data.password!,
        }),
      );

      this.usersState.addUser(user);
    } catch (error) {
      console.error(error);
    }
  }

  editUser(user: User) {
    this.editingUser.set(user);
  }

  async updateUser(data: any) {
    const user = this.editingUser();

    if (!user) return;

    try {
      const updatedUser = await firstValueFrom(
        this.usersApi.update(user.id, {
          name: data.name!,
          lastName: data.lastName!,
          username: data.username!,
          isActive: data.isActive!,
        }),
      );

      this.usersState.updateUser(updatedUser);

      this.editingUser.set(null);
    } catch (error) {
      console.error(error);
    }
  }

  async deleteUser(id: number) {
    try {
      await firstValueFrom(this.usersApi.delete(id));

      this.usersState.removeUser(id);
    } catch (error) {
      console.error(error);
    }
  }
}
