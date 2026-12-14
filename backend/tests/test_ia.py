from ollama import Client
from ollama import Options,Message

client = Client()

options = Options(
    temperature=0.2,
    top_p=0.4,
    num_ctx=1024,
    seed=42,
    repeat_penalty=1.3,
    num_thread=1
)
message_system = Message(
    role="system",
    content="Eres un analizador de datos. Responde con precisión clínica, datos fríos y sin lenguaje amigable."
)

message_user = Message(
    role="user",
    content="habeces la bida nos da sorpresas y nos lleba por caminos inespectedos, pero ay que tener fe en que todo saldra vien.",
)


try:
    result = client.generate(
        model='qwen3.5:0.8b',
        prompt="habeces la bida nos da sorpresas y nos lleba por caminos inespectedos, pero ay que tener fe en que todo saldra vien.",
        system="Eres un analizador de datos. Responde con precisión clínica, datos fríos y sin lenguaje amigable.",
        options=options,
        think=False
    )
    # print(response.message.content)
    print(result.response.strip())

    response = client.chat(
    model='qwen3.5:0.8b',
    think=False,
    options=options,    
    messages=[
        message_system, 
        message_user
        ],    
    )
    print(response.message.content)
except Exception as e:
    print(e)
finally:
    client.close()