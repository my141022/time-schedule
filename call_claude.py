from flask import Flask, request, jsonify
import requests

app = Flask(__name__)

@app.route('/call_claude', methods=['POST'])
def call_claude():
    api_key = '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'  # ここにAPIキーを入力
    url = 'https://api.anthropic.com/v1/messages'
    
    user_message = request.json.get('message', 'Hello, world')

    headers = {
        'x-api-key': api_key,
        'anthropic-version': '2023-06-01',
        'Content-Type': 'application/json'
    }
    
    data = {
        'model': 'claude-3-5-sonnet-20240620',
        'max_tokens': 1024,
        'messages': [{'role': 'user', 'content': user_message}]
    }
    
    response = requests.post(url, headers=headers, json=data)
    
    if response.status_code != 200:
        return jsonify({'error': response.json()}), response.status_code
    
    return jsonify(response.json())

if __name__ == '__main__':
    app.run(debug=True)
