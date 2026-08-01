import { computed, Injectable, signal } from "@angular/core";
import { User } from "../../models/users/user";

@Injectable({
  providedIn: "root"
})
export class UsersState {
  users = signal<User[]>([])

  isLoading = signal(false)

  error = signal("")

  totalUsers = computed(()=>this.users().length)

  setUsers (users: User[]) {
    this.users.set(users)
  }

  addUser(user: User) {
    this.users.update(users=>[...users, user])
  }

  updateUser(updated: User) {
    this.users.update(users => users.map(user=>user.id === updated.id ? updated : user))
  }

  removeUser(id: number) { this.users.update(users => users.filter( user => user.id !== id ) ); }


}
