param(
    [Parameter(Position=0)]
    [ValidateSet('start','stop','restart','logs','clean','status')]
    [string]$Action = 'start'
)

Write-Host "🐳 User Management - Docker Manager" -ForegroundColor Cyan
Write-Host "=====================================" -ForegroundColor Cyan
Write-Host ""

switch ($Action) {
    'start' {
        Write-Host "🚀 Iniciando todos os serviços..." -ForegroundColor Green
        docker-compose up -d --build
        Write-Host ""
        Write-Host "✅ Serviços iniciados!" -ForegroundColor Green
        Write-Host ""
        Write-Host "📱 Acesse a aplicação:" -ForegroundColor Yellow
        Write-Host "   Frontend: http://localhost:4200" -ForegroundColor White
        Write-Host "   API:      http://localhost:7000/api" -ForegroundColor White
        Write-Host "   Swagger:  http://localhost:7000/swagger" -ForegroundColor White
        Write-Host ""
        Write-Host "📊 Ver logs: .\docker-manager.ps1 logs" -ForegroundColor Gray
    }
    
    'stop' {
        Write-Host "🛑 Parando todos os serviços..." -ForegroundColor Yellow
        docker-compose down
        Write-Host "✅ Serviços parados!" -ForegroundColor Green
    }
    
    'restart' {
        Write-Host "🔄 Reiniciando todos os serviços..." -ForegroundColor Yellow
        docker-compose down
        docker-compose up -d --build
        Write-Host "✅ Serviços reiniciados!" -ForegroundColor Green
    }
    
    'logs' {
        Write-Host "📋 Exibindo logs (Ctrl+C para sair)..." -ForegroundColor Cyan
        docker-compose logs -f
    }
    
    'clean' {
        Write-Host "🧹 Limpando tudo (containers, volumes, imagens)..." -ForegroundColor Red
        $confirm = Read-Host "Tem certeza? Isso vai apagar o banco de dados! (s/n)"
        if ($confirm -eq 's') {
            docker-compose down -v
            docker-compose rm -f
            Write-Host "✅ Limpeza concluída!" -ForegroundColor Green
        } else {
            Write-Host "❌ Operação cancelada" -ForegroundColor Yellow
        }
    }
    
    'status' {
        Write-Host "📊 Status dos containers:" -ForegroundColor Cyan
        docker-compose ps
    }
}
