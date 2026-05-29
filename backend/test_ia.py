from ollama import chat

response = chat(
    model='qwen3.5:0.8b',
    messages=[{'role': 'user', 'content': 'Hello!'}],
    # stream=True,
)
print(response.message.content)

