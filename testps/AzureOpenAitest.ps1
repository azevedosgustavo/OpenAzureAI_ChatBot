# Configurações da API
$apiKey = "BbwDnqldqJyR34nxU5pIpOwozj5jn12EYAgKJxOqUudH7KBm7Xw5JQQJ99BBACYeBjFXJ3w3AAABACOG9CCD"
$searchApiKey = "9cvJ7C56Y5gISM68QXdvLKP5GDQpOkkjlOMSCUjNpXAzSeAHrgWO"
$openAiEndpoint = "https://techmeraiopenaiservice.openai.azure.com"
$deploymentId = "HRBOT_gpt_4o"
$searchEndpoint = "https://techmeraisearch099285489338.search.windows.net/"
$indexName = "vector-hrbot-document2"

# Define a pergunta para o OpenAI
$userInput = "I have been with the company for 5 years, how many vacation days am I entitled to?"

# Monta o corpo da requisição JSON
$body = @{
    messages = @(
        @{ role = "system"; content = "You are an HR bot that responds according to the documents" }
        @{ role = "user"; content = $userInput }
    )
    data_sources = @(
        @{
            type = "azure_search"
            parameters = @{
                endpoint = $searchEndpoint
                index_name = $indexName
                authentication = @{
                    type = "api_key"
                    key = $searchApiKey
                }
            }
        }
    )
} | ConvertTo-Json -Depth 10  # Converte para JSON com profundidade correta

# Faz a requisição para o OpenAI
$response = Invoke-RestMethod -Uri "$openAiEndpoint/openai/deployments/$deploymentId/chat/completions?api-version=2024-10-21" `
    -Method Post `
    -Body $body `
    -Headers @{
        "Content-Type" = "application/json"
        "api-key" = "$apiKey"
    }

# Exibe a resposta no terminal
Write-Output "Resposta do OpenAI:"
Write-Output $response.choices[0].message.content
