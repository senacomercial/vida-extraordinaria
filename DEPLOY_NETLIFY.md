# 🚀 Deploy Netlify - Guia Passo-a-Passo

## Status Atual

✅ Projeto compilado e testado  
✅ Git inicializado com commit inicial  
✅ Netlify.toml configurado  
✅ Pronto para deploy  

---

## PASSO 1: Criar Repositório GitHub

### 1.1 Criar novo repositório

1. Acesse https://github.com/new
2. Preencha:
   - **Repository name**: `vida-extraordinaria`
   - **Description**: `Personal transformation platform with AI mentoring`
   - **Privacy**: `Public` (ou Private)
3. **NÃO** selecione "Initialize this repository..."
4. Clique "Create repository"

### 1.2 Copiar instruções

A página mostrará comandos. Você usará os comandos:

```bash
git remote add origin https://github.com/YOUR_USERNAME/vida-extraordinaria.git
git branch -M main
git push -u origin main
```

---

## PASSO 2: Fazer Push para GitHub

Execute no seu terminal (na pasta `vida-extraordinaria`):

```bash
# Adicionar remote
git remote add origin https://github.com/YOUR_USERNAME/vida-extraordinaria.git

# Renomear branch para 'main'
git branch -M main

# Fazer push (primeira vez com -u)
git push -u origin main
```

**Nota**: Substitua `YOUR_USERNAME` pelo seu usuário do GitHub.

---

## PASSO 3: Conectar Netlify ao GitHub

### 3.1 Acessar Netlify

1. Acesse https://netlify.com
2. Clique "Sign up" (ou login se já tem conta)
3. Selecione "GitHub"
4. Autorize o Netlify a acessar sua conta GitHub

### 3.2 Criar novo site

1. No dashboard, clique "Add new site" → "Import an existing project"
2. Escolha GitHub
3. Procure por "vida-extraordinaria"
4. Clique para conectar

### 3.3 Configurar build

A próxima tela mostrará:

**Build command**: 
```
npm run build
```

**Publish directory**: 
```
dist
```

**Functions directory** (opcional):
```
netlify/functions
```

Clique "Deploy site"

---

## PASSO 4: Configurar Variáveis de Ambiente

Enquanto o Netlify está fazendo o build, vá para as configurações:

1. No Netlify Dashboard, vá para seu site
2. **Site Settings** → **Build & Deploy** → **Environment**
3. Clique "Edit variables"
4. Adicione as 3 variáveis:

| Chave | Valor |
|-------|-------|
| `ANTHROPIC_API_KEY` | `sk-ant-...` (sua API key) |
| `SUPABASE_URL` | `https://seu-projeto.supabase.co` |
| `SUPABASE_ANON_KEY` | Sua anon key do Supabase |

5. Clique "Save"

---

## PASSO 5: Aguardar Deploy

1. Vá para aba **Deploys**
2. Você verá "Building..." → "Published"
3. Isso leva ~3-5 minutos

Quando terminar:
- ✅ Status muda para "Published"
- ✅ Um link é gerado (ex: `https://vida-extraordinaria-abc123.netlify.app`)
- ✅ Seu site está VIVO! 🎉

---

## PASSO 6: Testar o Site

1. Clique no link gerado
2. Você deve ver a tela de login
3. Teste:
   - ✅ Criar conta
   - ✅ Fazer login
   - ✅ Criar um hábito
   - ✅ Completa-lo (testar coins)
   - ✅ Ir ao Mentor de IA
   - ✅ Enviar mensagem

Se tudo funciona → **Deploy bem-sucedido!** ✅

---

## PASSO 7: Configurar Domínio Customizado (Opcional)

Se quiser usar seu próprio domínio:

1. **Site Settings** → **Domain management**
2. Clique "Add custom domain"
3. Digite seu domínio (ex: `vida-extraordinaria.com`)
4. Siga as instruções para configurar DNS
5. Pronto! (propagação leva ~24h)

---

## 🐛 Se algo der errado

### Erro: "Build failed"

1. Vá para **Deploys** → clique no deploy falhado
2. Veja o log detalhado
3. Causas comuns:
   - Falta de variáveis de ambiente
   - node_modules não instalado
   - Erro de TypeScript

**Solução**: Sempre verifique que `npm install` rodou com sucesso.

### Erro: "Cannot connect to Claude API"

- Verify `ANTHROPIC_API_KEY` está correto em Environment variables
- Verifique que começa com `sk-ant-`
- Se ainda não funciona, gere uma nova API key

### Erro: "Cannot connect to Supabase"

- Verify `SUPABASE_URL` e `SUPABASE_ANON_KEY`
- Confirm que RLS policies estão habilitadas
- Verifique que não está usando Service Role Key

---

## 📊 Monitorar Deploy

No Netlify Dashboard:

- **Deploys**: Ver histórico de builds
- **Functions**: Logs do Claude API
- **Analytics**: Traffic e performance
- **Settings**: Configurações gerais

---

## ✅ Checklist Final

- [ ] GitHub repo criado
- [ ] Código feito push para GitHub
- [ ] Netlify conectado ao GitHub
- [ ] Build settings configurados
- [ ] Variáveis de ambiente adicionadas
- [ ] Build completo e published
- [ ] Site testado com sucesso
- [ ] (Opcional) Domínio customizado configurado

---

## 🎉 Sucesso!

Seu **Vida Extraordinária** está agora **live em produção**!

**URL**: https://vida-extraordinaria-xxx.netlify.app (ou seu domínio customizado)

---

## 📝 Próximos Passos

1. **Divulgar**: Compartilhe com amigos/família
2. **Monitorar**: Acompanhe logs e performance
3. **Melhorias**: Faça push de novas features (Netlify auto-deploy)
4. **Backup**: Configure backups automáticos do Supabase

---

**Perguntas?** Check [DEPLOYMENT.md](./DEPLOYMENT.md) para mais detalhes técnicos.

**Data**: Abril 9, 2026  
**Status**: 🚀 Pronto para produção
