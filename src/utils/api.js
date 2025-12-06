import axios from 'axios'

export async function sendPromptToModel(prompt) {
  try {
    const response = await axios.post('http://127.0.0.1:1234/v1/chat/completions', {
      model: 'local-model',
      messages: [{ role: 'user', content: prompt }]
    })
    return response.data.choices[0].message.content
  } catch (error) {
    console.error('Error sending prompt to model:', error)
    throw error
  }
}
