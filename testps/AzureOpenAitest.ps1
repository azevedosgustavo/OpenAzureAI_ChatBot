# Configurações da API
$apiKey = $env:SYSTEM_AZUREOPENAI_APIKEY
$searchApiKey = $env:SYSTEM_AZURESEARCHAI_APIKEY
$openAiEndpoint = $env:SYSTEM_AZUREOPENAI_URI # URI completa (já inclui /openai/deployments/...)
$deploymentId = "HRBOT_gpt_4o"
$searchEndpoint = $env:SYSTEM_AZURESEARCHAI_URI
$indexName = $env:SYSTEM_AZURESEARCHAI_INDEX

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
$response = Invoke-RestMethod -Uri $openAiEndpoint `
    -Method Post `
    -Body $body `
    -Headers @{
        "Content-Type" = "application/json"
        "api-key" = "$apiKey"
    }

# Exibe a resposta no terminal
Write-Output "Resposta do OpenAI:"
Write-Output $response.choices[0].message.content
