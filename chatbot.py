import streamlit as st
import requests

# Titre de l'application
st.set_page_config(page_title="Chatbot avec Groq + LLaMA", layout="centered")
st.title("🤖 Chatbot avec Groq + LLaMA 4")

# Stockage de la conversation dans la session
if "conversation" not in st.session_state:
    st.session_state.conversation = []

# Fonction pour appeler l'API Groq
def get_response(messages):
    url = "https://api.groq.com/openai/v1/chat/completions"
    headers = {
        "Content-Type": "application/json",
        "Authorization": f"Bearer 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"
    }
    payload = {
        "model": "meta-llama/llama-4-scout-17b-16e-instruct",
        "messages": messages
    }
    response = requests.post(url, headers=headers, json=payload)
    if response.status_code == 200:
        return response.json()["choices"][0]["message"]["content"]
    else:
        return f"❌ Erreur {response.status_code}: {response.text}"

# Saisie utilisateur
user_input = st.text_input("Tapez votre message :", key="user_input")

# Si bouton cliqué ou entrée appuyée
if st.button("Envoyer") and user_input:
    st.session_state.conversation.append({"role": "user", "content": user_input})
    response = get_response(st.session_state.conversation)
    st.session_state.conversation.append({"role": "assistant", "content": response})

# Affichage de la conversation
for msg in st.session_state.conversation:
    if msg["role"] == "user":
        st.markdown(f"👤 **Vous** : {msg['content']}")
    else:
        st.markdown(f"🤖 **Bot** : {msg['content']}")

