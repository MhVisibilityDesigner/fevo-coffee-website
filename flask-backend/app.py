# -*- coding: utf-8 -*-
"""
Fevo Coffee Backend Service
Teknologi: Python Flask, SQLite, HTML5, CSS3, Bootstrap 5
Deskripsi: Backend mandiri untuk melayani web coffee shop dengan kelola CRUD menu, galeri, promo, dan testimoni.
"""

import os
import sqlite3
from flask import Flask, render_markup, render_template, request, redirect, url_for, session, flash, jsonify
from werkzeug.security import generate_password_hash, check_password_hash

app = Flask(__name__)
app.secret_key = 'FEVO_SECRET_SUPER_KEY_2026'

# Lokasi Database SQLite
DATABASE = 'fevo_coffee.db'

def get_db():
    conn = sqlite3.connect(DATABASE)
    conn.row_factory = sqlite3.Row
    return conn

# Inisialisasi Database dan Seed Data Awal
def init_db():
    if not os.path.exists(DATABASE):
        conn = get_db()
        cursor = conn.cursor()
        
        # Tabel Admin
        cursor.execute('''
            CREATE TABLE IF NOT EXISTS admins (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                username TEXT UNIQUE NOT NULL,
                password_hash TEXT NOT NULL
            )
        ''')
        
        # Tabel Menu
        cursor.execute('''
            CREATE TABLE IF NOT EXISTS menu (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                price INTEGER NOT NULL,
                description TEXT,
                category TEXT NOT NULL,
                image TEXT NOT NULL,
                is_promo INTEGER DEFAULT 0,
                promo_price INTEGER
            )
        ''')
        
        # Tabel Galeri
        cursor.execute('''
            CREATE TABLE IF NOT EXISTS gallery (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                url TEXT NOT NULL,
                caption TEXT,
                category TEXT NOT NULL
            )
        ''')
        
        # Tabel Promo
        cursor.execute('''
            CREATE TABLE IF NOT EXISTS promos (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                title TEXT NOT NULL,
                description TEXT,
                code TEXT NOT NULL UNIQUE,
                discount_percent INTEGER NOT NULL,
                expiry_date TEXT NOT NULL
            )
        ''')

        # Tabel Testimoni
        cursor.execute('''
            CREATE TABLE IF NOT EXISTS reviews (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                rating INTEGER NOT NULL,
                comment TEXT NOT NULL,
                avatar TEXT NOT NULL,
                date TEXT NOT NULL
            )
        ''')
        
        # Seed Admin Default (username: admin, password: fevocoffee2026)
        hashed_pwd = generate_password_hash('fevocoffee2026')
        cursor.execute('INSERT INTO admins (username, password_hash) VALUES (?, ?)', ('admin', hashed_pwd))
        
        # Seed Menu Data
        menus = [
            ('Espresso Single Shot', 25000, 'Ekstraksi kopi murni konsentrasi tinggi dengan crema keemasan.', 'coffee', 'https://images.unsplash.com/photo-151097252790b-af4f902673a1?auto=format&fit=crop&w=600&q=80', 0, None),
            ('Fevo Cafe Latte', 35000, 'Paduan espresso premium khas Fevo dengan susu steamed lembut.', 'coffee', 'https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=600&q=80', 0, None),
            ('Fevo Palm Sugar Coffee', 38000, 'Kopi susu khas Fevo dengan paduan gula aren organik pilihan.', 'signature', 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=600&q=80', 1, 29000),
            ('Butter Croissant', 28000, 'Pastry khas Perancis berlapis-lapis, renyah di luar, empuk di dalam.', 'food', 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=600&q=80', 1, 22000),
            ('Classic Espresso Tiramisu', 40000, 'Kue tiramisu klasik Italia yang direndam espresso Fevo.', 'dessert', 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=600&q=80', 0, None)
        ]
        cursor.executemany('INSERT INTO menu (name, price, description, category, image, is_promo, promo_price) VALUES (?, ?, ?, ?, ?, ?, ?)', menus)
        
        conn.commit()
        conn.close()

# Inisialisasi Database saat aplikasi dimuat
init_db()

@app.route('/')
def home():
    conn = get_db()
    menu_items = conn.execute('SELECT * FROM menu').fetchall()
    gallery_items = conn.execute('SELECT * FROM gallery').fetchall()
    promos = conn.execute('SELECT * FROM promos').fetchall()
    reviews = conn.execute('SELECT * FROM reviews').fetchall()
    conn.close()
    
    return jsonify({
        "status": "success",
        "message": "Fevo Coffee API running perfectly.",
        "counts": {
            "menu": len(menu_items),
            "gallery": len(gallery_items),
            "promos": len(promos),
            "reviews": len(reviews)
        }
    })

# API Endpoints untuk Menu
@app.route('/api/menu', methods=['GET'])
def get_menu():
    conn = get_db()
    items = conn.execute('SELECT * FROM menu ORDER BY id DESC').fetchall()
    conn.close()
    return jsonify([dict(item) for item in items])

# Route Login Secure
@app.route('/login', methods=['GET', 'POST'])
def login():
    if request.method == 'POST':
        username = request.form['username']
        password = request.form['password']
        
        conn = get_db()
        admin = conn.execute('SELECT * FROM admins WHERE username = ?', (username,)).fetchone()
        conn.close()
        
        if admin and check_password_hash(admin['password_hash'], password):
            session['logged_in'] = True
            session['admin_user'] = username
            flash('Login berhasil!', 'success')
            return redirect(url_for('admin_dashboard'))
        else:
            flash('Username atau password salah!', 'danger')
            
    return """
    <html>
        <head>
            <title>Login Admin - Fevo Coffee</title>
            <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
        </head>
        <body class="bg-light d-flex align-items-center justify-content-center" style="height: 100vh;">
            <div class="card p-4 shadow" style="max-width: 400px; width: 100%;">
                <h3 class="text-center mb-4">Admin Fevo Coffee</h3>
                <form method="POST">
                    <div class="mb-3">
                        <label class="form-label">Username</label>
                        <input type="text" name="username" class="form-control" required>
                    </div>
                    <div class="mb-3">
                        <label class="form-label">Password</label>
                        <input type="password" name="password" class="form-control" required>
                    </div>
                    <button type="submit" class="btn btn-primary w-full">Login</button>
                </form>
            </div>
        </body>
    </html>
    """

# Dashboard Admin CRUD
@app.route('/admin')
def admin_dashboard():
    if not session.get('logged_in'):
        return redirect(url_for('login'))
        
    conn = get_db()
    menu_items = conn.execute('SELECT * FROM menu').fetchall()
    gallery_items = conn.execute('SELECT * FROM gallery').fetchall()
    promos = conn.execute('SELECT * FROM promos').fetchall()
    reviews = conn.execute('SELECT * FROM reviews').fetchall()
    conn.close()
    
    return """
    <html>
        <head>
            <title>Admin Dashboard - Fevo Coffee</title>
            <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
        </head>
        <body class="bg-light p-4">
            <div class="container bg-white p-5 rounded shadow">
                <h2>Fevo Coffee Admin Dashboard</h2>
                <hr>
                <h4>Tambah Menu</h4>
                <form action="/admin/menu/add" method="POST" class="row g-3">
                    <div class="col-md-4">
                        <input type="text" name="name" placeholder="Nama Menu" class="form-control" required>
                    </div>
                    <div class="col-md-2">
                        <input type="number" name="price" placeholder="Harga" class="form-control" required>
                    </div>
                    <div class="col-md-3">
                        <select name="category" class="form-select">
                            <option value="coffee">Coffee</option>
                            <option value="non-coffee">Non Coffee</option>
                            <option value="signature">Signature</option>
                            <option value="food">Food</option>
                            <option value="dessert">Dessert</option>
                        </select>
                    </div>
                    <div class="col-md-3">
                        <input type="text" name="image" placeholder="URL Foto" class="form-control" required>
                    </div>
                    <div class="col-12">
                        <textarea name="description" placeholder="Deskripsi" class="form-control" rows="2"></textarea>
                    </div>
                    <button type="submit" class="btn btn-success">Tambah Menu</button>
                </form>
                <hr>
                <h4>Menu Aktif</h4>
                <table class="table">
                    <thead>
                        <tr>
                            <th>Nama</th>
                            <th>Harga</th>
                            <th>Kategori</th>
                            <th>Aksi</th>
                        </tr>
                    </thead>
                    <tbody>
    """ + "".join([f"<tr><td>{m['name']}</td><td>{m['price']}</td><td>{m['category']}</td><td><a href='/admin/menu/delete/{m['id']}' class='btn btn-sm btn-danger'>Hapus</a></td></tr>" for m in menu_items]) + """
                    </tbody>
                </table>
                <a href="/logout" class="btn btn-secondary">Logout</a>
            </div>
        </body>
    </html>
    """

# Endpoint Tambah Menu
@app.route('/admin/menu/add', methods=['POST'])
def add_menu():
    if not session.get('logged_in'):
        return redirect(url_for('login'))
        
    name = request.form['name']
    price = int(request.form['price'])
    category = request.form['category']
    image = request.form['image']
    description = request.form.get('description', '')
    
    conn = get_db()
    conn.execute('INSERT INTO menu (name, price, category, image, description) VALUES (?, ?, ?, ?, ?)',
                 (name, price, category, image, description))
    conn.commit()
    conn.close()
    
    return redirect(url_for('admin_dashboard'))

# Endpoint Hapus Menu
@app.route('/admin/menu/delete/<int:item_id>')
def delete_menu(item_id):
    if not session.get('logged_in'):
        return redirect(url_for('login'))
        
    conn = get_db()
    conn.execute('DELETE FROM menu WHERE id = ?', (item_id,))
    conn.commit()
    conn.close()
    
    return redirect(url_for('admin_dashboard'))

@app.route('/logout')
def logout():
    session.clear()
    return redirect(url_for('login'))

if __name__ == '__main__':
    # Berjalan di port 5000 secara default untuk Flask backend
    app.run(host='0.0.0.5', port=5000, debug=True)
