# 📦 Instruções de Implantação - Grande Mãe Armazém

## 🔴 PROBLEMA RESOLVIDO: Erro 404 em Páginas Internas

Seu site é uma **Single Page Application (SPA)** e precisa de configuração especial no servidor para funcionar.

**Nota**: O site principal é `grandemae.com.br/` (raiz do domínio). O `/armazem/` é um projeto secundário/teste.

---

## ✅ O Que Foi Corrigido

1. **Favicon quebrado** → Criado e configurado
2. **`.htaccess` incompleto** → Melhorado com rewrite rules e cache
3. **Meta tags faltando** → Adicionadas para SEO
4. **Código sujo removido** → Limpeza de arquivos temporários

---

## 🚀 IMPLANTAÇÃO PASSO A PASSO

### Pré-Requisitos
- ✅ Acesso ao servidor (FTP ou SSH)
- ✅ Apache com `mod_rewrite` habilitado
- ✅ Pasta `/armazem/` criada no servidor (ou seu domínio raiz)

### Passo 1: Preparar o Deploy
```powershell
# No seu PC, na pasta do projeto:
cd "c:\Users\Blister\Downloads\grandemae-site-source (1)\grandemae-site-rebuilt"

# Fazer build final
npm run build

# Os arquivos prontos estão em: dist/
```

### Passo 2: Upload via FTP
1. Abra seu cliente FTP (FileZilla, WinSCP, etc)
2. Conecte ao seu servidor
3. **Navegue para a raiz do domínio** (ou paste raiz do site principal)
4. **Limpe completamente** a pasta antiga (se existir)
5. Faça upload de **todos os arquivos** da pasta `dist/`:
   ```
   ├── .htaccess          (IMPORTANTE!)
   ├── favicon.ico
   ├── index.html
   ├── robots.txt
   ├── sitemap.xml
   ├── assets/
   │   ├── *.js
   │   ├── *.css
   │   └── *.jpg / *.png
   ```

### Passo 3: Verificar Permissões
```bash
# No servidor, se tiver acesso SSH:
chmod 755 /path/to/armazem/          # Diretório
chmod 644 /path/to/armazem/.htaccess # Arquivo .htaccess
chmod 644 /path/to/armazem/*.html    # HTML
chmod 644 /path/to/armazem/assets/*  # Assets
```

### Passo 4: Validar no Servidor
Verifique se `mod_rewrite` está ativado:
```bash
apache2ctl -M | grep rewrite  # Linux/Mac
httpd -M | grep rewrite       # Windows
```

Se não estiver, ative:
- **cPanel**: Ir a "Apache Modules" e ativar `mod_rewrite`
- **Direto**: Editar `httpd.conf` e descomenter `LoadModule rewrite_module`

---

## 🧪 TESTES PÓS-IMPLANTAÇÃO

Após upload, teste **TODAS** estas URLs:

### Páginas Principais
- [ ] `https://grandemae.com.br/` → Deve abrir Home
- [ ] `https://grandemae.com.br/produtos` → Deve abrir Produtos
- [ ] `https://grandemae.com.br/sobre-nos` → Deve abrir Sobre
- [ ] `https://grandemae.com.br/como-comprar` → Deve abrir Como Comprar
- [ ] `https://grandemae.com.br/depoimentos` → Deve abrir Depoimentos
- [ ] `https://grandemae.com.br/faq` → Deve abrir FAQ

### Páginas de Blog
- [ ] `https://grandemae.com.br/blog/acender-vela-5-verdades`
- [ ] `https://grandemae.com.br/blog/medo-acender-vela-ver-espirito`

### Verificações de Segurança
- [ ] Abra DevTools (F12) → Aba Network
- [ ] Todos os arquivos devem ter status `200` (não 404)
- [ ] Favicon deve carregar (sem erro 404)
- [ ] CSS e JS devem estar comprimidos (gzip)

### Console do Navegador
- [ ] Não deve haver erros vermelhos
- [ ] Não deve haver warnings relevantes

---

## ❌ TROUBLESHOOTING

### Erro: "404 Not Found" em todas as páginas
**Solução:**
1. Confirme que `.htaccess` foi copiado corretamente
2. Verifique se `mod_rewrite` está ativado
3. Confirme que `RewriteBase` está correto:
   - Para domínio raiz: `RewriteBase /`
   - Para subpasta: `RewriteBase /nomedapasta/`

### Erro: "favicon.ico 404"
**Solução:**
- Favicon foi criado, mas se continuar falhando:
- Use um [favicon converter online](https://convertio.co)
- Gere um arquivo `.ico` e suba manualmente

### CSS/JS não carregam
**Solução:**
1. Limpe cache do navegador (Ctrl+Shift+Delete)
2. Verifique se `/assets/` foi copiada corretamente
3. Confirme permissões dos arquivos (chmod 644)

### Páginas internas funcionam mas redirecionam errado
**Solução:**
1. Edite `.htaccess` e confirme que `RewriteBase /` está correto
2. Se for subpasta, mude para `RewriteBase /nomedapasta/`
3. Verifique se o caminho corresponde à sua estrutura no servidor

---

## 🔐 SEGURANÇA

O `.htaccess` inclui:
- ✅ Bloqueio de acesso direto a arquivos sensíveis
- ✅ Proteção contra ataques MIME-sniffing
- ✅ Proteção contra clickjacking
- ✅ Headers de segurança padrão

---

## 📈 PERFORMANCE

O site está otimizado com:
- ✅ Compressão Gzip (CSS: 6.31 kB de 36 kB)
- ✅ Cache headers (1 ano para assets)
- ✅ Imagens comprimidas (16-78% de redução)
- ✅ Bundle minificado

---

## 📞 SUPORTE

Se continuar com problemas:
1. Verifique o arquivo `CORREÇÕES_APLICADAS.md` para detalhes técnicos
2. Confirme a versão do Apache (requer 2.2+)
3. Entre em contato com seu provedor de hospedagem

---

**Tudo pronto! ✅ Seu site está corrigido e pronto para produção.**
