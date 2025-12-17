import numpy as np

class PersonalityPredictor:
    def __init__(self):
        # Define personality traits (Big Five/OCEAN)
        self.traits = {
            'O': 'Openness',
            'C': 'Conscientiousness',
            'E': 'Extraversion',
            'A': 'Agreeableness',
            'N': 'Neuroticism'
        }
        
        # Question weights - simplified version
        self.question_weights = self._create_question_weights()
    
    def _create_question_weights(self):
        """Create question weights without scikit-learn dependency"""
        # Each question contributes to different traits
        # Format: [O, C, E, A, N] for each of 20 questions
        
        weights = []
        
        # Questions 1-5
        weights.append([0.8, 0.1, 0.2, 0.3, 0.1])  # Q1 - Openness
        weights.append([0.1, 0.8, 0.2, 0.1, 0.3])  # Q2 - Conscientiousness
        weights.append([0.2, 0.1, 0.8, 0.2, 0.1])  # Q3 - Extraversion
        weights.append([0.1, 0.2, 0.1, 0.8, 0.2])  # Q4 - Agreeableness
        weights.append([0.1, 0.1, 0.1, 0.1, 0.8])  # Q5 - Neuroticism
        
        # Questions 6-10
        weights.append([0.7, 0.2, 0.1, 0.3, 0.1])  # Q6 - Openness
        weights.append([0.1, 0.7, 0.2, 0.1, 0.2])  # Q7 - Conscientiousness
        weights.append([0.2, 0.1, 0.7, 0.2, 0.1])  # Q8 - Extraversion
        weights.append([0.2, 0.1, 0.1, 0.7, 0.2])  # Q9 - Agreeableness
        weights.append([0.1, 0.2, 0.1, 0.1, 0.7])  # Q10 - Neuroticism
        
        # Questions 11-15
        weights.append([0.6, 0.3, 0.3, 0.2, 0.1])  # Q11 - Openness
        weights.append([0.2, 0.6, 0.1, 0.2, 0.2])  # Q12 - Conscientiousness
        weights.append([0.3, 0.2, 0.6, 0.1, 0.1])  # Q13 - Extraversion
        weights.append([0.2, 0.2, 0.1, 0.6, 0.2])  # Q14 - Agreeableness
        weights.append([0.1, 0.1, 0.2, 0.1, 0.6])  # Q15 - Neuroticism
        
        # Questions 16-20
        weights.append([0.5, 0.3, 0.4, 0.3, 0.1])  # Q16 - Openness
        weights.append([0.2, 0.5, 0.2, 0.2, 0.3])  # Q17 - Conscientiousness
        weights.append([0.3, 0.2, 0.5, 0.1, 0.2])  # Q18 - Extraversion
        weights.append([0.2, 0.3, 0.1, 0.5, 0.2])  # Q19 - Agreeableness
        weights.append([0.2, 0.2, 0.2, 0.2, 0.5])  # Q20 - Neuroticism
        
        return np.array(weights)
    
    def normalize_scores(self, scores):
        """Normalize scores to 0-100 scale"""
        # Simple min-max normalization
        min_score = min(scores)
        max_score = max(scores)
        
        if max_score == min_score:
            return [50.0] * len(scores)  # Return middle values if all scores are equal
        
        normalized = []
        for score in scores:
            norm_score = ((score - min_score) / (max_score - min_score)) * 100
            normalized.append(round(norm_score, 2))
        
        return normalized
    
    def predict_personality(self, answers):
        """
        Predict personality traits from answers
        answers: list of 20 integers (1-5 scale)
        """
        # Convert answers to numpy array
        answers_array = np.array(answers)
        
        # Calculate raw trait scores
        raw_scores = np.dot(answers_array, self.question_weights)
        
        # Normalize scores to 0-100 scale
        trait_scores = self.normalize_scores(raw_scores)
        
        # Create result dictionary
        results = {}
        for i, (key, trait) in enumerate(self.traits.items()):
            results[trait] = trait_scores[i]
        
        # Determine dominant personality type
        dominant_idx = np.argmax(trait_scores)
        dominant_trait = list(self.traits.values())[dominant_idx]
        
        # Get personality description
        description = self.get_personality_description(results)
        
        # Get personality type based on combination
        personality_type = self.get_personality_type(results)
        
        return {
            'traits': results,
            'dominant_trait': dominant_trait,
            'personality_type': personality_type,
            'description': description,
            'raw_scores': {trait: round(float(score), 2) for trait, score in results.items()}
        }
    
    def get_personality_description(self, trait_scores):
        """Generate personality description based on scores"""
        descriptions = []
        
        # Openness
        if trait_scores['Openness'] > 70:
            descriptions.append("You are highly creative, curious, and open to new experiences.")
        elif trait_scores['Openness'] < 40:
            descriptions.append("You are practical, conventional, and prefer routine.")
        else:
            descriptions.append("You have a balanced approach to new experiences.")
        
        # Conscientiousness
        if trait_scores['Conscientiousness'] > 70:
            descriptions.append("You are very organized, reliable, and goal-oriented.")
        elif trait_scores['Conscientiousness'] < 40:
            descriptions.append("You are flexible, spontaneous, and less structured.")
        else:
            descriptions.append("You maintain a good balance between planning and flexibility.")
        
        # Extraversion
        if trait_scores['Extraversion'] > 70:
            descriptions.append("You are outgoing, energetic, and enjoy social situations.")
        elif trait_scores['Extraversion'] < 40:
            descriptions.append("You are reserved, quiet, and prefer solitary activities.")
        else:
            descriptions.append("You balance social and alone time well.")
        
        # Agreeableness
        if trait_scores['Agreeableness'] > 70:
            descriptions.append("You are compassionate, cooperative, and trusting.")
        elif trait_scores['Agreeableness'] < 40:
            descriptions.append("You are competitive, skeptical, and value independence.")
        else:
            descriptions.append("You balance cooperation with healthy skepticism.")
        
        # Neuroticism
        if trait_scores['Neuroticism'] > 70:
            descriptions.append("You are sensitive to stress and experience emotions intensely.")
        elif trait_scores['Neuroticism'] < 40:
            descriptions.append("You are emotionally stable, calm, and resilient.")
        else:
            descriptions.append("You handle emotions with reasonable stability.")
        
        return " ".join(descriptions)
    
    def get_personality_type(self, trait_scores):
        """Determine personality type based on trait combinations"""
        # Convert to binary classification (high/low)
        high_traits = []
        for trait, score in trait_scores.items():
            if score > 60:
                high_traits.append(trait[0])  # Take first letter
        
        # Define personality types based on combinations
        if len(high_traits) >= 3:
            if 'O' in high_traits and 'E' in high_traits:
                return "The Visionary"
            elif 'C' in high_traits and 'A' in high_traits:
                return "The Caregiver"
            elif 'E' in high_traits and 'N' in high_traits:
                return "The Passionate"
            else:
                return "The Balanced"
        elif len(high_traits) == 2:
            return "The Specialist"
        else:
            return "The Pragmatist"

# Initialize the predictor
predictor = PersonalityPredictor()