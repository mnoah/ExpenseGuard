# ExpenseGuard

A full-stack expense tracker with AI-powered categorization. I built it to learn
the Angular + .NET + Azure OpenAI stack hands-on.

## Stack
- **Front end:** Angular 22, TypeScript, reactive forms, signals, HTTP interceptor, route guard
- **API:** .NET 10 minimal API, Dapper
- **Database:** SQL Server (T-SQL stored procedures), running in Docker
- **AI:** Azure OpenAI (gpt-4.1-mini) with structured outputs

## AI categorization
The "Suggest category" button sends the expense description to the API, which calls
Azure OpenAI with a strict JSON schema. The model can only return one of five allowed
categories, plus a confidence score and a reason. The user reviews and can change the
suggestion before saving (human-in-the-loop), and the form still works if the AI
service is unavailable.

## Running locally
1. Start SQL Server in Docker, run `CREATE DATABASE ExpenseGuard;`, then run `database/schema.sql`.
2. **API:** set user secrets for `ConnectionStrings:ExpenseGuard`, `AzureOpenAI:Endpoint`,
   `AzureOpenAI:Key` and `AzureOpenAI:Deployment`, then run
   `dotnet run --urls http://localhost:5050` in `ExpenseGuard.Api`.
3. **UI:** run `npm install`, then `ng serve` in `expenseguard-ui`, and open http://localhost:4200.

## What's next
- Deploy to Azure App Service + Azure SQL
- Managed identity instead of API keys
- Microsoft Entra ID authentication (the current login is a placeholder)