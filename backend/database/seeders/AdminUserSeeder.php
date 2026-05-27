<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\User;
use Illuminate\Support\Facades\Hash;

class AdminUserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        User::updateOrCreate(
            ['email' => 'admin@aplicatie.ro'],
            [
                'first_name' => 'Super',
                'last_name' => 'Admin',
                'username' => 'admin_super',
                'password' => Hash::make('admin123'), // Nu uita să schimbi parola!
                'role' => 'admin', // Suprascrie default-ul de 'doctor'
                'color' => '#370091', // Alege o culoare reprezentativă
                'department' => 'Administrație',
                'email_verified_at' => now(), // Marchează email-ul ca verificat
            ]
        );
    }
}
