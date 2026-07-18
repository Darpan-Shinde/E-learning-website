import os
from dotenv import load_dotenv
from openai import OpenAI

# Load API key from .env
load_dotenv()
client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))

SYSTEM_PROMPT = "You are a helpful, concise assistant."

def chat_once(history, user_message, model="gpt-4o-mini"):
    """Send one turn to the Chat Completions API and return assistant text."""
    messages = [{"role": "system", "content": SYSTEM_PROMPT}] + history + [
        {"role": "user", "content": user_message}
    ]
    resp = client.chat.completions.create(
        model=model,
        messages=messages,
        temperature=0.7,
    )
    return resp.choices[0].message.content

def main():
    print("Simple GPT Chatbot (type 'exit' to quit)")
    history = []  # keep short context; append dicts with role/content
    while True:
        try:
            user = input("You: ").strip()
            if user.lower() in {"exit", "quit"}:
                print("Bye!")
                break

            reply = chat_once(history, user)
            print(f"Bot: {reply}\n")

            # maintain lightweight history
            history.append({"role": "user", "content": user})
            history.append({"role": "assistant", "content": reply})

            # optional: cap history length
            if len(history) > 12:
                history = history[-12:]

        except KeyboardInterrupt:
            print("\nBye!")
            break
        except Exception as e:
            print(f"[Error] {e}")

if __name__ == "__main__":
    main()