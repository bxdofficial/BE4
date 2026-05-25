from flask import Flask, render_template, request, jsonify, redirect
import json
import os
from datetime import datetime

app = Flask(__name__)
app.secret_key = os.environ.get('SECRET_KEY', 'byteegypt-secret-2024')

DISCORD_INVITE = "https://discord.gg/d7xJyFYxg"

def load_data(filename):
    path = os.path.join('data', filename)
    if os.path.exists(path):
        with open(path, 'r', encoding='utf-8') as f:
            return json.load(f)
    return []

@app.route('/')
def index():
    events = load_data('events.json')
    testimonials = load_data('testimonials.json')
    roadmap = load_data('roadmap.json')
    universities = load_data('universities.json')
    return render_template('index.html',
                           events=events,
                           testimonials=testimonials,
                           roadmap=roadmap,
                           universities=universities,
                           discord_invite=DISCORD_INVITE)

@app.route('/join', methods=['POST'])
def join():
    data = request.get_json()
    name = data.get('name', '').strip()
    university = data.get('university', '').strip()
    year = data.get('year', '').strip()
    interests = data.get('interests', [])
    if not name or not university or not year:
        return jsonify({'success': False, 'message': 'يرجى ملء جميع الحقول'})
    return jsonify({'success': True, 'redirect': DISCORD_INVITE})

@app.route('/api/stats')
def stats():
    return jsonify({
        'members': 179,
        'online': 24,
        'sessions': 2,
        'joined_today': 8,
        'last_join': 22
    })

@app.route('/api/events')
def get_events():
    return jsonify(load_data('events.json'))

@app.route('/admin')
def admin():
    return render_template('admin.html')

@app.errorhandler(404)
def not_found(e):
    return redirect('/')

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)
