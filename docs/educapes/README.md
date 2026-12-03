# Documentos do Educapes

- `Tales_Ludos_Educapes_2026.pdf`: documento de apresentação (A4), versão atualizada do PDF publicado no Educapes.
- `Infografico_Folder_Tales_Ludos_2026.pdf`: infográfico em folder de três dobras (A4 paisagem, frente e verso) com a
  sequência de criação de um jogo em 8 passos. Página 1: lado externo (aba interna, contracapa, capa); página 2: lado
  interno (passos 1 a 8).

Os PDFs são gerados a partir dos HTML desta pasta (`img/` tem as capturas de tela, a marca e os QR codes):

```bash
cd docs/educapes
google-chrome --headless=new --no-pdf-header-footer --print-to-pdf=Tales_Ludos_Educapes_2026.pdf "file://$PWD/tales-ludos-educapes.html"
google-chrome --headless=new --no-pdf-header-footer --print-to-pdf=Infografico_Folder_Tales_Ludos_2026.pdf "file://$PWD/folder-tales-ludos.html"
```

As capturas de tela mostram o jogo de exemplo "Noite estrelada de Van Gogh", o mesmo do vídeo tutorial. Se a
interface mudar, refaça as capturas e gere os PDFs de novo.
