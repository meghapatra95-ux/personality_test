from flask import Flask, render_template, request, flash, redirect, url_for
import os

app = Flask(__name__)
app.secret_key = 'your-secret-key-here'  # Change this for production

# Sample personality test questions (MBTI based)
PERSONALITY_QUESTIONS = [
    {
        'id': 1,
        'question': 'At a party, you usually:',
        'options': [
            {'text': 'Interact with many people', 'type': 'E'},
            {'text': 'Talk with a few close friends', 'type': 'I'}
        ]
    },
    {
        'id': 2,
        'question': 'You are more:',
        'options': [
            {'text': 'Realistic than speculative', 'type': 'S'},
            {'text': 'Speculative than realistic', 'type': 'N'}
        ]
    },
    {
        'id': 3,
        'question': 'When making decisions, you rely more on:',
        'options': [
            {'text': 'Logic and fairness', 'type': 'T'},
            {'text': 'Personal values and circumstances', 'type': 'F'}
        ]
    },
    {
        'id': 4,
        'question': 'You prefer:',
        'options': [
            {'text': 'Having things decided', 'type': 'J'},
            {'text': 'Keeping options open', 'type': 'P'}
        ]
    },
    # Add more questions as needed
]

# Personality type descriptions
PERSONALITY_TYPES = {
    'INTJ': {
        'name': 'The Architect',
        'description': 'Imaginative and strategic thinkers with a plan for everything.'
    },
    'INTP': {
        'name': 'The Logician',
        'description': 'Innovative inventors with an unquenchable thirst for knowledge.'
    },
    'ENTJ': {
        'name': 'The Commander',
        'description': 'Bold, imaginative and strong-willed leaders.'
    },
    'ENTP': {
        'name': 'The Debater',
        'description': 'Smart and curious thinkers who cannot resist an intellectual challenge.'
    },
    'INFJ': {
        'name': 'The Advocate',
        'description': 'Quiet and mystical, yet very inspiring and tireless idealists.'
    },
    'INFP': {
        'name': 'The Mediator',
        'description': 'Poetic, kind and altruistic people, always eager to help a good cause.'
    },
    'ENFJ': {
        'name': 'The Protagonist',
        'description': 'Charismatic and inspiring leaders, able to mesmerize their listeners.'
    },
    'ENFP': {
        'name': 'The Campaigner',
        'description': 'Enthusiastic, creative and sociable free spirits.'
    },
    'ISTJ': {
        'name': 'The Logistician',
        'description': 'Practical and fact-minded individuals, whose reliability cannot be doubted.'
    },
    'ISFJ': {
        'name': 'The Defender',
        'description': 'Very dedicated and warm protectors, always ready to defend their loved ones.'
    },
    'ESTJ': {
        'name': 'The Executive',
        'description': 'Excellent administrators, unsurpassed at managing things or people.'
    },
    'ESFJ': {
        'name': 'The Consul',
        'description': 'Extraordinarily caring, social and popular people, always eager to help.'
    },
    'ISTP': {
        'name': 'The Virtuoso',
        'description': 'Bold and practical experimenters, masters of all kinds of tools.'
    },
    'ISFP': {
        'name': 'The Adventurer',
        'description': 'Flexible and charming artists, always ready to explore and experience something new.'
    },
    'ESTP': {
        'name': 'The Entrepreneur',
        'description': 'Smart, energetic and very perceptive people, who truly enjoy living on the edge.'
    },
    'ESFP': {
        'name': 'The Entertainer',
        'description': 'Spontaneous, energetic and enthusiastic people – life is never boring around them.'
    }
}

@app.route('/')
def home():
    return render_template('index.html')

@app.route('/about')
def about():
    return render_template('about.html')

@app.route('/test', methods=['GET', 'POST'])
def test():
    if request.method == 'POST':
        # Calculate personality type
        scores = {'E': 0, 'I': 0, 'S': 0, 'N': 0, 'T': 0, 'F': 0, 'J': 0, 'P': 0}
        
        for i in range(1, len(PERSONALITY_QUESTIONS) + 1):
            answer = request.form.get(f'q{i}')
            if answer:
                scores[answer] += 1
        
        # Determine personality type
        personality_type = ''
        personality_type += 'E' if scores['E'] > scores['I'] else 'I'
        personality_type += 'S' if scores['S'] > scores['N'] else 'N'
        personality_type += 'T' if scores['T'] > scores['F'] else 'F'
        personality_type += 'J' if scores['J'] > scores['P'] else 'P'
        
        # Get personality description
        result = PERSONALITY_TYPES.get(personality_type, {
            'name': 'Unknown Type',
            'description': 'Unable to determine personality type.'
        })
        
        return render_template('test.html', 
                             result=result, 
                             personality_type=personality_type,
                             show_result=True,
                             questions=PERSONALITY_QUESTIONS)
    
    return render_template('test.html', questions=PERSONALITY_QUESTIONS, show_result=False)

@app.route('/contact', methods=['GET', 'POST'])
def contact():
    if request.method == 'POST':
        name = request.form.get('name')
        email = request.form.get('email')
        message = request.form.get('message')
        
        # Here you would typically save to database or send email
        flash('Thank you for your message! We will get back to you soon.', 'success')
        return redirect(url_for('contact'))
    
    return render_template('contact.html')

if __name__ == '__main__':
    app.run(debug=True)