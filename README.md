# Aniversariantes · Koinonia Coro Jovem

Aplicativo PWA para organizar aniversariantes e criar artes para o Koinonia Coro Jovem. Pode ser instalado no celular e funciona offline. Os cadastros e fotos ficam no armazenamento local do navegador (IndexedDB).

## Publicação

Este repositório é publicado pelo GitHub Pages em https://casuz4.github.io/koinonia-aniversariantes/. No GitHub, abra **Settings → Pages** e selecione **GitHub Actions** como origem de publicação.

## Atualizações

- O aplicativo consulta version.json ao abrir e a cada 6 horas enquanto permanecer aberto.
- Na área **Sobre → Atualizações do aplicativo**, é possível verificar manualmente e habilitar notificações do navegador.
- Quando uma versão nova é detectada, o aplicativo avisa e oferece **Atualizar agora**.
- Para publicar uma atualização futura, altere version em version.json, incremente APP_VERSION em index.html e VERSION em sw.js. Publique os arquivos juntos.

> As notificações do navegador só aparecem enquanto o aplicativo estiver aberto/ativo. Notificações push com o app totalmente fechado exigem um serviço push e configuração adicional.

## Dados e backup

Os dados pessoais não são enviados ao GitHub. Eles permanecem no navegador/dispositivo. Use **Salvar backup** regularmente e guarde o arquivo JSON em local seguro; para trocar de aparelho, use **Restaurar**.

## Estrutura

- index.html — aplicativo
- manifest.json — configuração instalável
- sw.js — cache offline e atualização do PWA
- version.json — versão publicada consultada pelo app
- icons/koinonia.svg e favicon.svg — ícones vetoriais

## Como instalar

- **Android (Chrome):** abra o site, toque no menu ⋮ e escolha **Instalar app** ou **Adicionar à tela inicial**.
- **iPhone (Safari):** abra o site, toque em **Compartilhar** e escolha **Adicionar à Tela de Início**.
- **Computador (Chrome/Edge):** use o ícone de instalação na barra de endereço ou o menu do navegador.

O projeto atual é um PWA, não um APK. Para distribuir um APK Android, será necessário empacotar o PWA (por exemplo, com Trusted Web Activity/Bubblewrap) e configurar a assinatura Android.

## Aplicativo Android (APK)

O workflow **Koinonia Android APK** em GitHub Actions gera um APK de teste assinado com a chave debug do Android e publica o arquivo como artefato para download. A chave debug é recriada a cada execução; portanto, para atualizações instaláveis sobre uma versão anterior, será necessário configurar uma chave de assinatura permanente nos GitHub Secrets. O APK de teste é distribuído fora da Play Store e o Android poderá exibir avisos de segurança.

Para baixar: abra **Actions → Koinonia Android APK → execução mais recente → Artifacts → Koinonia-Android-APK** e extraia o APK do ZIP.
