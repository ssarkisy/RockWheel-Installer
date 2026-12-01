// RockWheel's window in pt-BR: its catalog (i18n.js explains the format).
// The object given to I18N.add is strict JSON: the tests read it as such.
"use strict";
I18N.add("pt-BR", {
 "checkButton": "Verificar iPod",
 "checking": "Verificando…",
 "fromFolder": "Instalar de uma pasta…",
 "footChecks": "Procura novas versões ao abrir",
 "about": "Sobre",
 "download": "Download de {mb} MB",
 "searching": "Procurando o iPod…",
 "connectHead": "Conecte o iPod",
 "connectText": {
  "mac": "Conecte-o com o cabo dele. Com o firmware original ele deve aparecer no Finder; se não aparecer, ative primeiro no Finder o uso como disco.",
  "windows": "Conecte-o com o cabo dele. Com o firmware original ele deve aparecer no Explorador de Arquivos; se não aparecer, ative primeiro para ele «Ativar uso como disco» no iTunes.",
  "linux": "Conecte com o cabo dele. Com o firmware original ele deve aparecer no gerenciador de arquivos; se não aparecer, ative antes o uso como disco no Finder de um Mac ou no iTunes de um PC."
 },
 "moreHead": "Há mais de um iPod conectado",
 "moreText": "{n, plural, one {Há # iPod conectado. Deixe conectado só aquele em que vai instalar.} many {Há # de iPods conectados. Deixe conectado só aquele em que vai instalar.} other {Há # iPods conectados. Deixe conectado só aquele em que vai instalar.}}",
 "macHead": {
  "mac": "Este iPod está formatado para Mac",
  "windows": "Este iPod não está formatado para Windows"
 },
 "macText": {
  "mac": "O RockWheel precisa do formato do Windows (FAT32). A mudança apaga tudo no iPod; quando o RockWheel estiver instalado, uma sincronização com o Finder traz sua música de volta.",
  "windows": "O RockWheel precisa do formato Windows (FAT32). Restaure o iPod no iTunes neste PC: ele fica em FAT32, mas é apagado. Sincronize-o primeiro e depois instale o RockWheel.",
  "linux": "O RockWheel precisa do formato do Windows (FAT32), e no Linux este app ainda não consegue mudar o formato. Restaure o iPod no iTunes de um PC com Windows (isso o formata como FAT32 e o apaga), ou mude o formato com o RockWheel num Mac. Depois instale o RockWheel."
 },
 "eraseHint": "Nada é apagado até você digitar ERASE na próxima tela.",
 "erase": {
  "head": "Apagar este iPod para o RockWheel?",
  "text": "{name, select, none {Passar o iPod para o formato do Windows (FAT32) apaga tudo nele: músicas, fotos, podcasts e qualquer arquivo que você guarde nele.} other {Passar “{name}” para o formato do Windows (FAT32) apaga tudo nele: músicas, fotos, podcasts e qualquer arquivo que você guarde nele.}}",
  "steps": [
   "Sincronize-o primeiro com o Finder: só assim as reproduções e classificações desde a última sincronização chegam ao seu Mac.",
   "Quando o RockWheel estiver instalado, sincronize-o de novo: sua música volta do seu Mac. Fotos e arquivos que estão só no iPod, não."
  ],
  "stays": "{model, select, photo {O software da Apple fica no iPod photo, ao lado do RockWheel.} other {O software da Apple fica no iPod Video, ao lado do RockWheel.}}",
  "label": "Digite ERASE para confirmar",
  "note": "O macOS pede sua senha antes de apagar qualquer coisa. Mantenha o iPod conectado até o RockWheel dizer que terminou.",
  "cancel": "Cancelar",
  "button": "Apagar e instalar"
 },
 "noVolumeHead": "O volume de música do iPod não está presente",
 "noVolumeText": {
  "mac": "O Mac vê o iPod, mas não montou o volume de música. Aguarde um momento, ou desconecte e conecte de novo. Se ainda assim ele não aparecer, por exemplo depois de um apagamento que não terminou, restaure o iPod no Finder: selecione-o e clique em Restaurar iPod.",
  "windows": "O Windows vê o iPod, mas não atribuiu uma letra de unidade a ele. Ele pode estar formatado para Mac: «Verificar iPod» vai dizer.",
  "linux": "O Linux vê o iPod, mas não montou o volume de música dele. Abra o iPod no gerenciador de arquivos, ou desconecte e conecte de novo."
 },
 "cantReadText": {
  "mac": "O RockWheel não tem permissão para ler o iPod. Permita em Ajustes do Sistema › Privacidade e Segurança › Arquivos e Pastas › Volumes Removíveis.",
  "windows": "O RockWheel não conseguiu ler a unidade do iPod.",
  "linux": "O RockWheel não conseguiu ler a unidade do iPod."
 },
 "deviceName": "iPod",
 "deviceMeta": "{free, select, none {{size}} other {{size} · {free} livres}}",
 "gb": "{n} GB",
 "noDevice": "Nenhum iPod",
 "onYourIpod": "No seu iPod",
 "latest": "A mais recente",
 "available": "Disponível",
 "kindRockWheel": "RockWheel",
 "kindRockbox": "Rockbox",
 "kindStock": "Só o firmware original",
 "kindDev": "Versão de desenvolvimento",
 "kindUnfinished": "Atualização não concluída",
 "kindOther": "Firmware para outro player ({target})",
 "noRockWheel": "Nenhum",
 "versionUnknown": "Desconhecida",
 "latestUnknown": "—",
 "latestOffline": "Não foi possível verificar",
 "latestChecking": "Verificando…",
 "offers": {
  "install": "É possível instalar o RockWheel {to}. Sua música fica no iPod, e o firmware original também.",
  "rockbox": "Rockbox. Os ajustes dele ficariam em uma pasta chamada .rockbox-old.",
  "update": "Atualização {from} → {to} disponível. Seus ajustes, biblioteca e contagens de reprodução ficam como estão.",
  "up_to_date": "Atualizado: {version} é a versão mais recente.",
  "newer": "{version} é mais recente que a última versão publicada, {latest}.",
  "development_build": "Uma versão de desenvolvimento: nenhuma versão é oferecida para ela automaticamente.",
  "unknown_version": "RockWheel, mas não é possível ler a versão.",
  "no_release": "",
  "not_supported": "Este iPod não é compatível: o RockWheel funciona no iPod Video (5ª e 5,5ª geração) e no iPod photo.",
  "no_build": "A versão mais recente, {version}, não tem o RockWheel para este iPod.",
  "finish": "A atualização para {to} não foi concluída. Até ser concluída, o iPod inicia a versão anterior."
 },
 "go": {
  "install": "Instalar RockWheel {to}",
  "update": "Atualizar para {to}",
  "reinstall": "Reinstalar {version}",
  "finish": "Concluir a atualização para {to}",
  "erase": "Apagar e instalar o RockWheel…"
 },
 "passwordNote": {
  "mac": "O macOS pede sua senha para ler o disco do iPod. «Verificar iPod» não grava nada.",
  "windows": "O Windows pede sua permissão para ler o disco do iPod. «Verificar iPod» não grava nada.",
  "linux": "O sistema pede sua senha para abrir o disco do iPod. «Verificar iPod» não grava nada."
 },
 "goNote": {
  "mac": "O macOS pede sua senha uma vez, para verificar o disco do iPod.",
  "windows": "O Windows pede sua permissão uma vez, para verificar o disco do iPod.",
  "linux": "O sistema pede sua senha para abrir o disco do iPod."
 },
 "cancelledNote": {
  "mac": "Cancelado. Nada foi alterado.",
  "windows": "Cancelado. Nada foi alterado.",
  "linux": "Cancelado. Nada foi alterado. Se você ainda não definiu uma senha para esta conta, como num Steam Deck novo, abra o Konsole e digite passwd."
 },
 "resultHead": "Resultados da verificação",
 "resultRaw": "O relatório completo",
 "cancelled": {
  "mac": "A verificação foi cancelada. Nada foi lido.",
  "windows": "A verificação foi cancelada. Nada foi lido.",
  "linux": "A verificação foi cancelada. Nada foi lido. Se você ainda não definiu uma senha para esta conta, como num Steam Deck novo, abra o Konsole e digite passwd."
 },
 "failed": "A verificação falhou: {error}",
 "rows": {
  "model": "Modelo",
  "format": "Formato",
  "bootloader": "Carregador de inicialização",
  "partition": "Partição do firmware",
  "sector": "Tamanho do setor",
  "osos": "Imagem principal do firmware",
  "next": "Imagem seguinte",
  "gap": "Espaço após o carregador",
  "maxBoot": "Maior carregador que cabe",
  "method": "Lido via",
  "patcherError": "ipodpatcher",
  "directError": "Leitura direta",
  "refused": "Recusado"
 },
 "modelVideo": "iPod Video",
 "modelPhoto": "iPod photo",
 "modelOther": "Outro iPod (modelo {number})",
 "formatWin": "Windows (FAT32), «winpod»",
 "formatMac": "Mac (HFS+), «macpod»",
 "bootloaderYes": "{name, select, none {Instalado, {n, plural, one {# byte} many {# de bytes} other {# bytes}}} other {Instalado, {n, plural, one {# byte} many {# de bytes} other {# bytes}} ({name})}}",
 "bootloaderNo": "Não instalado",
 "bootloaderUnknown": "Desconhecido: não foi possível ler o disco",
 "bytes": "{n, plural, one {# byte} many {# de bytes} other {# bytes}}",
 "osos": "em {offset}, com {length}, carregador em +{entry}",
 "methods": {
  "authopen": "authopen do macOS",
  "direct": "uma leitura direta",
  "helper": "o assistente"
 },
 "run": {
  "headUpdate": "Atualizando para {version}",
  "headFinish": "Concluindo a atualização para {version}",
  "headFolder": "Instalando de uma pasta",
  "sub": "Mantenha o iPod conectado.",
  "files": {
   "now": "Baixando {version}",
   "nowFolder": "Verificando os arquivos",
   "done": "Baixado e verificado",
   "doneFolder": "Arquivos verificados"
  },
  "ipod": {
   "now": "Verificando o iPod",
   "nowNote": {
    "mac": "O macOS pede sua senha",
    "windows": "O Windows pede permissão",
    "linux": "O sistema pede sua senha"
   },
   "done": "iPod verificado",
   "doneNote": "{model, select, photo {iPod photo, pronto para a atualização} other {iPod Video, pronto para a atualização}}",
   "doneNoteFirst": "{model, select, photo {iPod photo, pronto para o RockWheel} other {iPod Video, pronto para o RockWheel}}"
  },
  "erase": {
   "now": "Apagando o iPod e formatando-o para Windows",
   "nowNote": "Não desconecte o iPod",
   "done": "Apagado e formatado para Windows",
   "checked": "{model, select, photo {iPod photo, formatado para Mac} other {iPod Video, formatado para Mac}}"
  },
  "prepare": {
   "now": "Preparando o iPod para iniciar o RockWheel",
   "nowNote": {
    "mac": "",
    "windows": "O Windows pede permissão de novo"
   },
   "done": "iPod pronto para iniciar o RockWheel",
   "doneNote": "O firmware próprio do iPod também fica"
  },
  "copy": "Copiando o RockWheel {version}",
  "check": "Verificando a cópia",
  "eject": {
   "mac": "Ejetando",
   "windows": "Removendo com segurança"
  },
  "filesOf": "{total, plural, one {{done} de # arquivo} many {{done} de # de arquivos} other {{done} de # arquivos}}",
  "mbOf": "{done} de {total} MB",
  "stop": "Parar",
  "stopping": "Vai parar depois deste arquivo…"
 },
 "done": {
  "head": "O RockWheel {version} está no seu iPod",
  "ejected": {
   "mac": "O iPod foi ejetado.",
   "windows": "O iPod foi removido com segurança."
  },
  "next": "Desconecte o iPod. Ele reinicia sozinho com {version}.",
  "firstSteps": {
   "mac": [
    "Desconecte o iPod. Se ele não reiniciar sozinho, mantenha pressionados Menu e o botão central até reiniciar.",
    "Conecte de novo. Ele aparece no Finder como iPod: sincronize sua música por lá. Não escolha Restaurar no Finder: isso apaga o iPod e remove o RockWheel.",
    "Desconecte. A biblioteca é carregada enquanto a barra de progresso avança."
   ],
   "windows": [
    "Desconecte o iPod. Se ele não reiniciar sozinho, mantenha pressionados Menu e o botão central até reiniciar.",
    "Conecte de novo. Ele aparece no iTunes como iPod: sincronize sua música por lá. Não escolha Restaurar no iTunes: isso apaga o iPod e remove o RockWheel.",
    "Desconecte. A biblioteca é carregada enquanto a barra de progresso avança."
   ],
   "linux": [
    "Desconecte o iPod. Se ele não reiniciar sozinho, mantenha pressionados Menu e o botão central até reiniciar.",
    "Conecte de novo. Sincronize sua música com o Finder de um Mac ou o iTunes de um PC, ou copie músicas para ele no gerenciador de arquivos: o iPod as adiciona à biblioteca. Não restaure: isso apaga o iPod e remove o RockWheel.",
    "Desconecte. A biblioteca é carregada enquanto a barra de progresso avança."
   ]
  },
  "convertedStep": "Conecte de novo. Ele aparece no Finder como iPod: sincronize-o lá, e sua música volta do seu Mac. Não escolha Restaurar no Finder: isso apaga o iPod e remove o RockWheel.",
  "firstNote": "{model, select, photo {Para iniciar antes o firmware original, ative a chave Hold durante a inicialização.} other {Para iniciar antes o firmware original, por exemplo para vídeo, ative a chave Hold durante a inicialização.}}",
  "rewritten": "{n, plural, one {# arquivo foi gravado duas vezes: a primeira cópia não foi lida igual.} many {# de arquivos foram gravados duas vezes: a primeira cópia não foi lida igual.} other {# arquivos foram gravados duas vezes: a primeira cópia não foi lida igual.}}",
  "gamesMissing": "Estes arquivos não têm os jogos adicionais, então os jogos ficaram como estavam.",
  "button": "OK"
 },
 "errors": {
  "no_room": {
   "head": "O iPod precisa de mais {short_mb} MB de espaço livre",
   "text": {
    "mac": "Libere um pouco de espaço (remova alguns álbuns no Finder) e tente de novo. Nada foi alterado no iPod.",
    "windows": "Libere um pouco de espaço (remova alguns álbuns no iTunes) e tente de novo. Nada foi alterado no iPod.",
    "linux": "Libere espaço (remova algumas músicas do iPod) e tente de novo. Nada foi alterado no iPod."
   }
  },
  "download": {
   "head": "Não foi possível baixar o RockWheel",
   "text": "Verifique a conexão com a internet e clique em Continuar."
  },
  "damaged": {
   "head": "O download está danificado",
   "text": "As somas de verificação não conferem, então nada foi copiado. Tente de novo mais tarde."
  },
  "unknown_bootloader": {
   "head": "O carregador de inicialização não é o esperado",
   "text": "O carregador de inicialização da versão não é um dos que o app conhece. Nada foi copiado."
  },
  "missing": {
   "head": "Essa pasta não tem o RockWheel para este iPod",
   "text": "Escolha a pasta de uma versão do RockWheel, ou uma pasta de compilação com o rockbox.zip."
  },
  "no_build": {
   "head": "Esta versão não tem o RockWheel para este iPod",
   "text": "Instale de uma pasta com o RockWheel para este iPod, ou espere uma versão que o tenha. Nada foi alterado."
  },
  "archive": {
   "head": "Não é possível ler os arquivos",
   "text": "O arquivo compactado do firmware está danificado ou não é o RockWheel para este iPod. Nada foi copiado."
  },
  "files": {
   "head": "Não é possível ler os arquivos",
   "text": "Copie o relatório para relatar o problema."
  },
  "no_ipod": {
   "head": "O iPod não está conectado",
   "text": "Conecte-o e clique em Continuar."
  },
  "no_volume": {
   "head": "O volume de música do iPod não está presente",
   "text": "Aguarde um momento, ou desconecte o iPod e conecte de novo; depois clique em Continuar."
  },
  "more_than_one": {
   "head": "Há mais de um iPod conectado",
   "text": "Deixe conectado só aquele em que vai instalar."
  },
  "mac_formatted": {
   "head": {
    "mac": "Este iPod está formatado para Mac",
    "windows": "Este iPod não está formatado para Windows"
   },
   "text": {
    "mac": "O RockWheel precisa do formato do Windows (FAT32). Volte e escolha Apagar e instalar o RockWheel… para mudá-lo. Nada foi alterado.",
    "windows": "O RockWheel precisa do formato Windows (FAT32). Restaure o iPod no iTunes neste PC: ele fica em FAT32, mas é apagado. Nada foi alterado.",
    "linux": "O RockWheel precisa do formato do Windows (FAT32), e no Linux este app ainda não consegue mudar o formato. Restaure o iPod no iTunes de um PC com Windows, ou mude o formato com o RockWheel num Mac. Nada foi alterado."
   }
  },
  "erase_failed": {
   "head": "Não foi possível apagar o iPod",
   "text": "O novo formato não foi aplicado, então o RockWheel colocou o antigo de volta: o iPod está como estava, formatado para Mac, com sua música. Reconecte-o e tente de novo."
  },
  "erase_half": {
   "head": "O iPod ficou meio apagado",
   "text": "O disco dele agora não tem nenhum dos formatos inteiro. Restaure-o no Finder: selecione o iPod e clique em Restaurar iPod, o que devolve o software da Apple e o formato do Mac. Depois abra o RockWheel de novo. Se o Finder não vir o iPod, coloque-o antes no modo de disco: segure Menu e Select até ele reiniciar, depois Select e Play."
  },
  "format_failed": {
   "head": "Não foi possível formatar o iPod",
   "text": "Ele está apagado, e o novo volume de música não pôde ser gravado. Restaure-o no Finder: selecione o iPod e clique em Restaurar iPod. Depois abra o RockWheel de novo."
  },
  "erase_not_seen": {
   "head": "O Mac não viu o novo formato do iPod",
   "text": "O iPod está apagado e formatado para Windows, e o software da Apple continua iniciando nele. Desconecte-o, conecte-o de novo e abra o RockWheel: a instalação continua dali. Quando o RockWheel estiver instalado, sincronize o iPod com o Finder para trazer sua música de volta."
  },
  "convert_refused": {
   "head": "O RockWheel não consegue mudar o formato deste iPod",
   "text": "O disco dele não está organizado como o RockWheel espera, então nada foi apagado. Copie o relatório para um issue."
  },
  "not_supported": {
   "head": "Este iPod não é compatível",
   "text": "O RockWheel funciona no iPod Video (5ª e 5,5ª geração) e no iPod photo. Nada foi alterado."
  },
  "not_supported_layout": {
   "head": "Este iPod não é compatível",
   "text": {
    "mac": "O RockWheel funciona no iPod Video (5ª e 5,5ª geração) e no iPod photo, e o disco deste iPod não está organizado como o deles. Se for um deles, restaure-o no Finder (isso o apaga) e depois instale o RockWheel. Nada foi alterado.",
    "windows": "O RockWheel funciona no iPod Video (5ª e 5,5ª geração) e no iPod photo, e o disco deste iPod não está organizado como o deles. Se for um deles, restaure-o no iTunes ou no Apple Devices (isso o apaga) e depois instale o RockWheel. Nada foi alterado.",
    "linux": "O RockWheel funciona no iPod Video (5ª e 5,5ª geração) e no iPod photo, e o disco deste iPod não está organizado como o deles. Se for um deles, restaure-o no Finder de um Mac ou no iTunes de um PC (isso o apaga) e depois instale o RockWheel. Nada foi alterado."
   }
  },
  "old_firmware": {
   "head": "Este iPod precisa primeiro do software mais recente da Apple",
   "text": {
    "mac": "Ele tem o software {has} da Apple, e o RockWheel precisa do {needs}. Selecione o iPod no Finder e clique em Atualizar, não em Restaurar: atualizar mantém sua música. Depois abra o RockWheel de novo. Nada foi alterado.",
    "windows": "Ele tem o software {has} da Apple, e o RockWheel precisa do {needs}. Selecione o iPod no iTunes e clique em Atualizar, não em Restaurar: atualizar mantém sua música. Depois abra o RockWheel de novo. Nada foi alterado.",
    "linux": "Ele tem o software {has} da Apple, e o RockWheel precisa do {needs}. Selecione o iPod no Finder de um Mac ou no iTunes de um PC e clique em Atualizar, não em Restaurar: atualizar mantém sua música. Depois abra o RockWheel de novo. Nada foi alterado."
   }
  },
  "unreadable": {
   "head": "Não é possível ler o iPod",
   "text": "Conecte-o de novo e clique em Continuar."
  },
  "not_allowed": {
   "head": "A senha não foi aceita",
   "text": {
    "mac": "É necessária a senha de um administrador para ler e preparar o disco do iPod. Nada foi alterado.",
    "windows": "É necessária a senha de um administrador para ler e preparar o disco do iPod. Nada foi alterado.",
    "linux": "É necessária a senha de um administrador para ler e preparar o disco do iPod. Nada foi alterado. Se você ainda não definiu uma senha para esta conta, como num Steam Deck novo, abra o Konsole e digite passwd."
   }
  },
  "no_password": {
   "head": "O sistema não conseguiu pedir sua senha",
   "text": "Abrir o disco do iPod exige sua senha. Num Steam Deck, defina uma antes: abra o Konsole e digite passwd. Depois tente de novo. Nada foi alterado."
  },
  "no_udisks": {
   "head": "O RockWheel precisa do udisks2",
   "text": "Ele encontra e abre o iPod pelo udisks2, que não está rodando neste computador. Instale o pacote udisks2 do seu sistema, ou instale o RockWheel com o script num terminal."
  },
  "no_bootloader_file": {
   "head": "Estes arquivos não podem preparar um iPod novo",
   "text": "Uma primeira instalação precisa do bootloader da versão para este iPod. Escolha a pasta de uma versão, ou instale a versão mais recente. Nada foi alterado."
  },
  "prepare_refused": {
   "head": "Não é possível preparar o iPod",
   "text": "O firmware não está organizado como esperado. Copie o relatório para relatar o problema. Nada foi alterado."
  },
  "restore_ipod": {
   "head": "O RockWheel não pode ser instalado no firmware deste iPod",
   "text": {
    "mac": "A partição do firmware dele está organizada de um jeito que o instalador não consegue mudar com segurança, então nada foi alterado. Restaurar o iPod no Finder organiza de novo: selecione-o e clique em Restaurar iPod. Isso apaga o iPod e remove as mudanças que outros apps fizeram no software da Apple dele; depois sincronize sua música de novo. Então instale o RockWheel.",
    "windows": "A partição do firmware dele está organizada de um jeito que o instalador não consegue mudar com segurança, então nada foi alterado. Restaurar o iPod no iTunes ou no Apple Devices organiza de novo. Isso apaga o iPod e remove as mudanças que outros apps fizeram no software da Apple dele; depois sincronize sua música de novo. Então instale o RockWheel.",
    "linux": "A partição de firmware dele está organizada de um jeito que o instalador não pode mudar com segurança, então nada foi alterado. Restaurar o iPod no Finder de um Mac ou no iTunes de um PC a organiza de novo. Isso apaga o iPod e remove mudanças que outros apps fizeram no software da Apple; depois coloque sua música de volta. Então instale o RockWheel."
   }
  },
  "cut_short": {
   "head": "A última instalação foi interrompida",
   "text": {
    "mac": "A cópia neste computador do que essa instalação mudou está danificada ou faltando, então o RockWheel não consegue terminá-la nem desfazê-la. O firmware do iPod pode estar alterado pela metade: restaure o iPod no Finder (selecione-o e clique em Restaurar iPod; isso o apaga) e depois instale o RockWheel.",
    "windows": "A cópia neste computador do que essa instalação mudou está danificada ou faltando, então o RockWheel não consegue terminá-la nem desfazê-la. O firmware do iPod pode estar alterado pela metade: restaure o iPod no iTunes ou no Apple Devices (isso o apaga) e depois instale o RockWheel.",
    "linux": "A cópia neste computador do que aquela instalação mudou está danificada ou faltando, então o RockWheel não consegue terminá-la nem desfazê-la. O firmware do iPod pode estar alterado pela metade: restaure o iPod no Finder de um Mac ou no iTunes de um PC (isso o apaga) e depois instale o RockWheel."
   }
  },
  "backup": {
   "head": "O RockWheel não conseguiu salvar um backup",
   "text": "Ele primeiro salva neste computador uma cópia do que altera, e não conseguiu. Nada foi alterado."
  },
  "backup_room": {
   "head": "Não há espaço para o backup neste computador",
   "text": "Antes de mudar o iPod, o RockWheel salva neste computador uma cópia do que altera, e para isso precisa de {short_mb} MB livres. Libere um pouco de espaço e pressione Continuar. Nada foi alterado."
  },
  "unmount": {
   "head": "O iPod está em uso",
   "text": "{by, select, none {Feche qualquer janela aberta no iPod e clique em Continuar. Nada foi alterado.} other {{by} está usando o iPod. Feche-o e clique em Continuar. Nada foi alterado.}}"
  },
  "rolled_back": {
   "head": "Não foi possível preparar o iPod",
   "text": "O que foi gravado não foi lido igual, então o RockWheel deixou o iPod como estava. Conecte-o de novo e clique em Continuar para tentar outra vez."
  },
  "restore_failed": {
   "head": "O iPod ficou meio preparado",
   "text": "O RockWheel salvou neste computador o que alterou. Conecte o iPod de novo e clique em Continuar: ele primeiro conclui ou desfaz a alteração. Se enquanto isso o iPod não iniciar, o modo de disco continua funcionando: mantenha pressionados o botão central e Play enquanto ele reinicia."
  },
  "backup_copy": {
   "head": "O RockWheel não conseguiu salvar seu backup",
   "text": "O backup do iPod não pôde ser copiado para a pasta do app, então ficou onde o relatório indica. Copie o relatório para relatar o problema."
  },
  "fda_refused": {
   "head": "O macOS continua recusando o disco do iPod",
   "text": "O Acesso Total ao Disco está ativado, e mesmo assim o macOS não deixou o RockWheel chegar ao disco do iPod. Copie o relatório para relatar o problema. Nada foi alterado."
  },
  "prepare_failed": {
   "head": "Não foi possível preparar o iPod",
   "text": "Nada foi alterado no iPod. Os detalhes dizem por quê; clique em Continuar para tentar de novo, e copie o relatório se acontecer outra vez."
  },
  "check_unknown": {
   "head": "Não foi possível ler o disco do iPod",
   "text": "Conecte o iPod de novo e clique em Continuar. Nada foi alterado."
  },
  "check_failed": {
   "head": "Não foi possível verificar o iPod",
   "text": "Conecte o iPod de novo e clique em Continuar. Nada foi alterado."
  },
  "ipod_changed": {
   "head": "O iPod mudou",
   "text": "Conecte só o iPod com que você começou e clique em Continuar."
  },
  "write": {
   "head": "A cópia parou",
   "text": "Conecte o iPod de novo e clique em Continuar: a atualização continua daqui. Até lá, o iPod inicia a versão anterior."
  },
  "full": {
   "head": "O iPod está cheio",
   "text": "Libere um pouco de espaço e clique em Continuar. Até lá, o iPod inicia a versão anterior."
  },
  "read": {
   "head": "Não foi possível ler a cópia de novo",
   "text": "Conecte o iPod de novo e clique em Continuar para verificá-la outra vez."
  },
  "remount": {
   "head": "Não foi possível verificar a cópia",
   "text": "{by, select, none {Feche qualquer janela do Finder aberta no iPod e clique em Continuar.} other {{by} está usando o iPod. Feche-o e clique em Continuar.}}"
  },
  "mismatch": {
   "head": "A cópia não conferiu, duas vezes",
   "text": "Um arquivo foi lido diferente depois de ser gravado de novo. O iPod pode ter um problema de disco: copie o relatório para relatar o problema e depois clique em Continuar para tentar mais uma vez."
  },
  "generic": {
   "head": "Algo deu errado",
   "text": "Copie o relatório para relatar o problema."
  },
  "afterErase": "O iPod está apagado e agora tem o formato do Windows; o software da Apple continua iniciando nele. Clique em Continuar para instalar o RockWheel. Quando estiver instalado, sincronize o iPod com o Finder para trazer sua música de volta.",
  "erasedNote": "O iPod já está apagado e tem o formato do Windows: quando o RockWheel estiver instalado, sincronize-o com o Finder para trazer sua música de volta.",
  "nothingChanged": "Nada foi alterado.",
  "cancelledHead": "A janela da senha foi cancelada"
 },
 "stopped": {
  "head": "Parado",
  "text": "A atualização não foi concluída. Até ser concluída, o iPod inicia a versão anterior. O app vai oferecer concluí-la da próxima vez.",
  "textEarly": "Nada foi alterado no iPod."
 },
 "copyReport": "Copiar relatório",
 "copied": "Copiado",
 "continueButton": "Continuar",
 "finishButton": "Concluir a atualização",
 "back": "Voltar",
 "details": "Detalhes",
 "fda": {
  "head": "Permita que o RockWheel chegue ao disco do iPod",
  "text": "O macOS não deixou o RockWheel ler nem preparar o disco do iPod, nem com sua senha. Ele precisa do Acesso Total ao Disco uma vez:",
  "steps": [
   "Abra Ajustes do Sistema › Privacidade e Segurança › Acesso Total ao Disco.",
   "Ative o RockWheel. Se ele não estiver na lista, adicione-o com +: ele está em Aplicativos.",
   "Se o macOS pedir para encerrar o RockWheel, aceite e abra-o de novo.",
   "Clique em Tentar de Novo."
  ],
  "open": "Abrir Ajustes",
  "again": "Tentar de Novo",
  "note": "O RockWheel só usa isso para o disco do iPod. Depois você pode desativar o acesso de novo."
 },
 "options": {
  "head": "Opções",
  "games": {
   "title": "Jogos adicionais",
   "text": "Oito jogos do Rockbox em Extras › Jogos, atualizados a cada atualização.",
   "pendingOn": "Os jogos adicionais são incluídos ao instalar ou atualizar.",
   "pendingOff": "Os jogos adicionais são removidos ao instalar ou atualizar.",
   "noIpod": "Conecte o iPod para escolher.",
   "noGames": "A versão mais recente não tem jogos extras para este iPod."
  },
  "folders": {
   "title": "Pastas de playlists",
   "text": {
    "mac": "O Finder não sincroniza as pastas de playlists com este iPod. Traga-as do Música e elas vão aparecer depois da próxima sincronização.",
    "windows": "O iTunes não sincroniza as pastas de playlists com este iPod. Traga-as do iTunes e elas vão aparecer depois da próxima sincronização."
   },
   "more": {
    "mac": "Mudou as pastas? Traga-as de novo. Para o iPod vão só os nomes das pastas e as playlists que elas contêm, e nada sai deste Mac.",
    "windows": "Mudou as pastas? Traga-as de novo. Para o iPod vão só os nomes das pastas e as playlists que elas contêm, e nada sai deste PC."
   },
   "hint": {
    "mac": "O macOS pergunta uma vez se o RockWheel pode ler suas playlists no Música.",
    "windows": "É preciso o iTunes do site da Apple: o da Microsoft Store não pode ser lido."
   },
   "go": {
    "mac": "Trazer do Música",
    "windows": "Trazer do iTunes"
   },
   "reading": {
    "mac": "Lendo suas playlists no Música…",
    "windows": "Lendo suas playlists no iTunes…"
   },
   "done": "{folders, plural, one {# pasta com {playlists, plural, one {# playlist} many {# de playlists} other {# playlists}} foi para o iPod. Ela vai aparecer depois da próxima sincronização.} many {# de pastas com {playlists, plural, one {# playlist} many {# de playlists} other {# playlists}} foram para o iPod. Elas vão aparecer depois da próxima sincronização.} other {# pastas com {playlists, plural, one {# playlist} many {# de playlists} other {# playlists}} foram para o iPod. Elas vão aparecer depois da próxima sincronização.}}",
   "none": {
    "mac": "O Música não tem pastas de playlists, então nada foi gravado: o iPod mantém as pastas que tem. Se o Música acabou de abrir, aguarde a biblioteca carregar e tente de novo.",
    "windows": "O iTunes não tem pastas de playlists, então nada foi gravado: o iPod mantém as pastas que tem. Se o iTunes acabou de abrir, aguarde a biblioteca carregar e tente de novo."
   },
   "needsRockWheel": "Instale o RockWheel primeiro: as pastas vão para a pasta própria dele no iPod.",
   "openAutomation": "Abrir Ajustes",
   "errors": {
    "not_allowed": {
     "mac": "O RockWheel não tem permissão para ler o Música. Em Ajustes do Sistema › Privacidade e Segurança › Automação, ative o Música sob o RockWheel e tente de novo. Nada foi gravado.",
     "windows": "O iTunes recusou. Nada foi gravado."
    },
    "no_answer": {
     "mac": "O Música não respondeu. Abra o Música, feche qualquer janela que ele mostre e tente de novo. Nada foi gravado.",
     "windows": "O iTunes não respondeu. Abra o iTunes, feche qualquer janela que ele mostre e tente de novo. Nada foi gravado."
    },
    "no_itunes": "Não foi possível falar com o iTunes. Instale o iTunes pelo site da Apple (o da Microsoft Store não pode ser lido), abra-o uma vez e tente de novo. Nada foi gravado.",
    "unreadable": {
     "mac": "Não foi possível ler a resposta do Música. Nada foi gravado.",
     "windows": "Não foi possível ler a resposta do iTunes. Nada foi gravado."
    },
    "failed": {
     "mac": "A leitura das playlists no Música falhou. Nada foi gravado.",
     "windows": "A leitura das playlists no iTunes falhou. Nada foi gravado."
    },
    "no_rockwheel": "Instale o RockWheel primeiro: as pastas vão para a pasta própria dele no iPod. Nada foi gravado.",
    "no_ipod": "Conecte o iPod e tente de novo. Nada foi gravado.",
    "more_than_one": "Há mais de um iPod conectado. Deixe só um e tente de novo. Nada foi gravado.",
    "mac_formatted": "Este iPod precisa primeiro do formato Windows (FAT32). Nada foi gravado.",
    "no_volume": "O volume de música do iPod não está presente. Aguarde um momento e tente de novo. Nada foi gravado.",
    "ipod_changed": "O iPod mudou enquanto as playlists eram lidas. Conecte-o de novo e tente outra vez. Nada foi gravado.",
    "write": "Não foi possível gravar as pastas no iPod. Conecte-o de novo e traga-as outra vez.",
    "generic": "Algo deu errado. Nada foi gravado."
   }
  },
  "covers": {
   "title": "Capas",
   "line": {
    "awaitingSync": "As capas ainda não foram sincronizadas. Sincronize seu iPod.",
    "waiting": "{n, plural, one {# capa ainda não foi sincronizada. Sincronize de novo.} many {# capas ainda não foram sincronizadas. Sincronize de novo.} other {# capas ainda não foram sincronizadas. Sincronize de novo.}}",
    "cantShow": "{n, plural, one {# capa não pode ser mostrada no iPod. «Fazer capas» resolve isso.} many {# capas não podem ser mostradas no iPod. «Fazer capas» resolve isso.} other {# capas não podem ser mostradas no iPod. «Fazer capas» resolve isso.}}",
    "noArtwork": {
     "mac": "{n, plural, one {# música não tem capa no Música. Adicione a capa no Música e sincronize.} many {# músicas não têm capa no Música. Adicione a capa no Música e sincronize.} other {# músicas não têm capa no Música. Adicione a capa no Música e sincronize.}}",
     "windows": "{n, plural, one {# música não tem capa no iTunes. Adicione a capa no iTunes e sincronize.} many {# músicas não têm capa no iTunes. Adicione a capa no iTunes e sincronize.} other {# músicas não têm capa no iTunes. Adicione a capa no iTunes e sincronize.}}",
     "linux": "{n, plural, one {# música não tem capa no app que você usa para sincronizar. Adicione a capa lá e sincronize.} many {# músicas não têm capa no app que você usa para sincronizar. Adicione a capa lá e sincronize.} other {# músicas não têm capa no app que você usa para sincronizar. Adicione a capa lá e sincronize.}}"
    },
    "blurry": "Algumas capas parecem borradas no menu principal. Escolha «Refazer Capas Sincronizadas» no iPod e sincronize.",
    "allFine": "Todas as capas estão no iPod."
   },
   "go": "Fazer capas para músicas adicionadas manualmente",
   "goCount": "{n, plural, one {Fazer capas para # música adicionada manualmente} many {Fazer capas para # músicas adicionadas manualmente} other {Fazer capas para # músicas adicionadas manualmente}}",
   "synced": "As músicas sincronizadas recebem as capas do seu computador.",
   "allSynced": "Todas as músicas deste iPod estão sincronizadas. As capas delas vêm do seu computador."
  },
  "extcovers": {
   "hint": "As imagens vêm das próprias músicas, ou de cover.jpg ou folder.jpg ao lado delas.",
   "stop": "Parar",
   "stopping": "Parando…",
   "reading": "Lendo as músicas do iPod…",
   "readingCount": "Lendo as músicas do iPod… {done} de {total}",
   "making": "Fazendo capas… {done} de {total}",
   "writing": "Gravando as capas no iPod…",
   "done": "{n, plural, one {# capa foi para o iPod.} many {# capas foram para o iPod.} other {# capas foram para o iPod.}}",
   "leftOut": "{n, plural, one {# não coube: o iPod faz ela sozinho, se puder.} many {# não couberam: o iPod faz sozinho as que puder.} other {# não couberam: o iPod faz sozinho as que puder.}}",
   "clashing": "{n, plural, one {# imagem ficou para o iPod: ela começa e termina como outra, e o iPod as confundiria.} many {# imagens ficaram para o iPod: cada uma começa e termina como outra, e o iPod as confundiria.} other {# imagens ficaram para o iPod: cada uma começa e termina como outra, e o iPod as confundiria.}}",
   "undecodable": "{n, plural, one {Não foi possível ler # imagem.} many {Não foi possível ler # imagens.} other {Não foi possível ler # imagens.}}",
   "eject": "Ejete o iPod, e elas aparecem quando ele atualizar a biblioteca.",
   "noPictures": "Nenhuma das músicas adicionadas manualmente tem imagem, nem na música nem ao lado.",
   "allKnown": "O iPod já tem as capas de todas as músicas adicionadas manualmente.",
   "knownRest": "As outras o iPod já tem.",
   "unreadable": "Não foi possível ler as imagens destas músicas. Nada foi gravado.",
   "noRoom": "Não há espaço no iPod para as capas. Libere espaço e tente de novo. Nada foi gravado.",
   "stopped": "Parado. Nada foi gravado.",
   "needsRockWheel": "Instale o RockWheel primeiro: as capas vão para a pasta própria dele no iPod.",
   "errors": {
    "older": "Atualize o RockWheel primeiro: a versão neste iPod não aceita capas do computador. Nada foi gravado.",
    "read": "Não foi possível ler as músicas do iPod. Conecte-o de novo e tente outra vez. Nada foi gravado.",
    "not_allowed": "O macOS não deixa o RockWheel ler o iPod: permita em Ajustes do Sistema › Privacidade e Segurança › Arquivos e Pastas › RockWheel › Volumes Removíveis. Nada foi gravado.",
    "not_allowed_old": "O macOS não deixa o RockWheel ler o iPod: permita em Preferências do Sistema › Segurança e Privacidade › Privacidade › Arquivos e Pastas › RockWheel › Volumes Removíveis. Nada foi gravado.",
    "write": "Não foi possível gravar as capas no iPod. Conecte-o de novo e tente outra vez."
   }
  },
  "language": {
   "title": "Idioma",
   "automatic": "Automático: {language}"
  }
 },
 "lastfm": {
  "send": "Enviar minhas reproduções para o Last.fm",
  "text": {
   "mac": "Quando você conecta um iPod com o RockWheel, as músicas que ele tocou vão para sua conta do Last.fm. Enquanto isso estiver ativado, um ícone na barra de menus mostra.",
   "windows": "Quando você conecta um iPod com o RockWheel, as músicas que ele tocou vão para sua conta do Last.fm. Enquanto isso estiver ativado, um ícone na área de notificação mostra."
  },
  "signingIn": "Permita o RockWheel na página do Last.fm no seu navegador e depois volte aqui.",
  "openPage": "Abrir a Página de Novo",
  "cancel": "Cancelar",
  "signInFailed": "Não foi possível entrar: {error}",
  "failed": "Não foi possível enviar: {error}",
  "loginFailed": "Não foi possível mudar o início ao fazer login: {error}",
  "moveFirst": "Primeiro mova o RockWheel para a pasta Aplicativos: o assistente do Last.fm inicia ao fazer login a partir de onde o RockWheel está.",
  "move": "Mover para Aplicativos",
  "moveFailed": "Não foi possível mover o RockWheel: {error}",
  "moveDenied": "O macOS não deixou o RockWheel mudar a cópia na pasta Aplicativos. Arraste o RockWheel para lá você mesmo, ou permita-o em Ajustes do Sistema › Privacidade e Segurança › Gerenciamento de Apps e tente de novo.",
  "moveNotYours": "A cópia do RockWheel na pasta Aplicativos é de outro usuário ou do macOS, então esta não pode substituí-la. Arraste o RockWheel para lá você mesmo: o Finder vai pedir sua senha.",
  "logKept": "Não foi possível esvaziar o registro do iPod, então as reproduções dele serão verificadas de novo na próxima vez; nenhuma é enviada duas vezes.",
  "signedIn": "Conectado como {name}",
  "signOut": "Sair do Last.fm",
  "atLogin": "Iniciar ao fazer login",
  "notify": "Avisar depois de cada envio",
  "notifyOff": "As notificações do RockWheel Last.fm estão desativadas nos Ajustes do Sistema",
  "notifyOffOld": "As notificações do RockWheel Last.fm estão desativadas nas Preferências do Sistema",
  "notifyOpen": "Abrir ajustes de notificações",
  "notifyOpenOld": "Abrir preferências de notificações",
  "stopped": "O envio está parado: nada é enviado até você iniciá-lo aqui ou fazer login de novo.",
  "start": "Iniciar",
  "signInAgain": "Entrar de Novo",
  "waitingPlays": "{n, plural, one {# reprodução aguarda o próximo envio.} many {# de reproduções aguardam o próximo envio.} other {# reproduções aguardam o próximo envio.}}",
  "tooOld": "{n, plural, one {# reprodução tinha mais de duas semanas, e o Last.fm não aceita.} many {# de reproduções tinham mais de duas semanas, e o Last.fm não aceita.} other {# reproduções tinham mais de duas semanas, e o Last.fm não aceita.}}",
  "ahead": "{n, plural, one {# reprodução tem data mais de um dia à frente do relógio deste computador: o relógio do iPod provavelmente estava errado.} many {# de reproduções têm data mais de um dia à frente do relógio deste computador: o relógio do iPod provavelmente estava errado.} other {# reproduções têm data mais de um dia à frente do relógio deste computador: o relógio do iPod provavelmente estava errado.}}",
  "review": "Revisar…",
  "aheadSheet": {
   "head": "Reproduções com data no futuro",
   "text": "O relógio deste computador marca {now} ({zone}). O iPod registrou estas reproduções mais de um dia depois, então o Last.fm não as aceitaria: elas aguardam no registro do iPod.",
   "logged": "Registrada",
   "song": "Música",
   "setAside": "Deixar de Lado",
   "keep": "Continuar Aguardando",
   "note": "As deixadas de lado não são enviadas, e uma cópia fica neste computador. Depois, acerte o relógio do iPod.",
   "needsIpod": "Conecte o iPod para deixá-las de lado."
  },
  "agent": {
   "waiting": "Aguardando um iPod",
   "sending": "Enviando reproduções para o Last.fm…",
   "sent": "{n, plural, one {# reprodução enviada, {when}} many {# de reproduções enviadas, {when}} other {# reproduções enviadas, {when}}}",
   "nothing": "Nada novo para enviar, {when}",
   "allSent": "Nenhuma reprodução nova: tudo já foi enviado (verificado {when})",
   "when": "{day, select, today {hoje às {time}} yesterday {ontem às {time}} other {em {date} às {time}}}",
   "notSignedIn": "Entre no Last.fm pelo RockWheel",
   "signInAgain": "O Last.fm pede para você entrar de novo",
   "network": "Não foi possível acessar o Last.fm: nova tentativa depois",
   "dailyLimit": "O limite diário do Last.fm foi atingido: o resto vai amanhã",
   "noApi": "Esta versão não pode enviar para o Last.fm",
   "failed": "Não foi possível enviar: veja o RockWheel",
   "sendNow": "Enviar Agora",
   "open": "Abrir o RockWheel…",
   "atLogin": "Iniciar ao Fazer Login",
   "quit": "Encerrar",
   "notifySent": "{n, plural, one {# reprodução enviada para o Last.fm} many {# de reproduções enviadas para o Last.fm} other {# reproduções enviadas para o Last.fm}}",
   "notifySignIn": "O Last.fm pede para você entrar de novo: abra o RockWheel",
   "notifyAllSent": "Nenhuma reprodução nova: tudo já foi enviado para o Last.fm",
   "busy": "O RockWheel está ocupado com o iPod: tente de novo em um minuto",
   "noIpod": "Nenhum iPod com o RockWheel está conectado",
   "unreadable": "Não foi possível ler o registro do iPod: tente de novo em um instante",
   "notAllowed": "O macOS não deixa o RockWheel Last.fm ler o iPod: permita em Ajustes do Sistema › Privacidade e Segurança › Arquivos e Pastas › RockWheel Last.fm › Volumes Removíveis",
   "notAllowedOld": "O macOS não deixa o RockWheel Last.fm ler o iPod: permita em Preferências do Sistema › Segurança e Privacidade › Privacidade › Arquivos e Pastas › RockWheel Last.fm › Volumes Removíveis"
  }
 },
 "appUpdate": {
  "available": "Saiu o app RockWheel {version}",
  "button": "Atualizar",
  "downloading": "Baixando a atualização… {pct}%",
  "installing": "Instalando a atualização…",
  "failed": "A atualização não foi instalada. O RockWheel continua como estava.",
  "busy": "Termine o que está em andamento e depois pressione Atualizar.",
  "moveFirst": "Primeiro mova o RockWheel para a pasta Aplicativos: de onde está agora, ele não consegue se atualizar."
 },
 "aboutText": {
  "title": "RockWheel",
  "version": "Versão do app {version}",
  "line": "{version} · {system}",
  "licence": "Software livre: você pode compartilhá-lo e modificá-lo nos termos da Licença Pública Geral GNU, versão 3 ou posterior. O código-fonte está sob a GPL versão 2 ou posterior; o app é construído com a biblioteca de janelas Tauri, sob a Licença Apache 2.0, então o app como um todo está sob a versão 3 ou posterior.",
  "network": "Ao abrir, ele pergunta ao GitHub qual é a versão mais recente do RockWheel e a versão mais nova deste app. Só baixa os arquivos dessa versão, e uma nova versão do app quando você escolhe Atualizar. Nada sobre você, este computador ou seu iPod é enviado. Com “Enviar minhas reproduções para o Last.fm” ativado, as músicas que seu iPod tocou vão para sua conta do Last.fm.",
  "close": "Fechar"
 },
 "system": {
  "prompt_check": "O RockWheel quer ler o disco do seu iPod para ver qual firmware ele inicia.",
  "prompt_install": "O RockWheel quer verificar o disco do seu iPod e prepará-lo para iniciar o RockWheel.",
  "prompt_prepare": "O RockWheel quer preparar o disco do seu iPod para iniciar o RockWheel.",
  "prompt_convert": "O RockWheel quer apagar o disco do seu iPod, formatá-lo para Windows e prepará-lo para iniciar o RockWheel.",
  "prompt_admin_read": "O RockWheel quer ler diretamente o disco do seu iPod.",
  "prompt_admin_prepare": "O RockWheel quer preparar o disco do seu iPod para iniciar o RockWheel.",
  "prompt_admin_convert": "O RockWheel quer apagar o disco do seu iPod e formatá-lo para Windows.",
  "picker_title": "Escolha a pasta de uma versão do RockWheel, ou uma pasta de compilação com o rockbox.zip",
  "plist_apple_events": "O RockWheel lê suas pastas de playlists do Música, para mostrá-las no seu iPod.",
  "plist_removable_volumes": "O RockWheel lê qual versão do seu firmware está no seu iPod.",
  "menu_about": "Sobre o RockWheel",
  "menu_services": "Serviços",
  "menu_hide": "Ocultar RockWheel",
  "menu_hide_others": "Ocultar Outros",
  "menu_show_all": "Mostrar Tudo",
  "menu_quit": "Encerrar RockWheel",
  "menu_file": "Arquivo",
  "menu_close_window": "Fechar Janela",
  "menu_edit": "Editar",
  "menu_undo": "Desfazer",
  "menu_redo": "Refazer",
  "menu_cut": "Recortar",
  "menu_copy": "Copiar",
  "menu_paste": "Colar",
  "menu_select_all": "Selecionar Tudo",
  "menu_view": "Visualizar",
  "menu_fullscreen": "Entrar em Tela Cheia",
  "menu_window": "Janela",
  "menu_minimize": "Minimizar",
  "menu_zoom": "Zoom",
  "menu_help": "Ajuda"
 },
 "eject": {
  "button": "Ejetar iPod",
  "label": "Ejetar o iPod",
  "ejecting": {
   "mac": "Ejetando…",
   "windows": "Removendo com segurança…"
  },
  "head": {
   "mac": "O iPod foi ejetado",
   "windows": "O iPod foi removido com segurança"
  },
  "text": "Você já pode desconectá-lo. O RockWheel atualiza sua biblioteca ao iniciar, enquanto a barra de progresso avança.",
  "textPlain": "Você já pode desconectá-lo.",
  "busy": {
   "mac": "{pid, select, none {{by} está usando o iPod, então ele não foi ejetado. Feche-o, ou espere um pouco, e tente de novo.} other {{by} (PID {pid}) está usando o iPod, então ele não foi ejetado. Feche-o, ou espere um pouco, e tente de novo.}}",
   "windows": "{pid, select, none {{by} está usando o iPod, então ele não foi removido com segurança. Feche-o, ou espere um pouco, e tente de novo.} other {{by} (PID {pid}) está usando o iPod, então ele não foi removido com segurança. Feche-o, ou espere um pouco, e tente de novo.}}"
  },
  "busyUnknown": {
   "mac": "Algo está usando o iPod, então ele não foi ejetado. Feche qualquer janela aberta no iPod, espere um pouco e tente de novo.",
   "windows": "Algo está usando o iPod, então ele não foi removido com segurança. Feche qualquer janela aberta no iPod, espere um pouco e tente de novo."
  },
  "failed": {
   "mac": "Não foi possível ejetar o iPod: {error}",
   "windows": "Não foi possível remover o iPod com segurança: {error}"
  }
 },
 "digitGroup": "1.234 12.345"
});
