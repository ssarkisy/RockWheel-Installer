// RockWheel's window in pt-BR: its catalog (i18n.js explains the format).
// The object given to I18N.add is strict JSON: the tests read it as such.
"use strict";
I18N.add("pt-BR", {
 "checkButton": "Verificar iPod",
 "checking": "Verificando…",
 "fromFolder": "Instalar de uma pasta…",
 "footChecks": "Procura novas versões ao abrir",
 "about": "Sobre",
 "sendLogs": "Enviar registros…",
 "showIn": {
  "mac": "Mostrar no Finder",
  "windows": "Mostrar no Explorador de Arquivos",
  "linux": "Mostrar na pasta"
 },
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
  "steps": {
   "mac": [
    "Sincronize-o primeiro com o Finder: só assim as reproduções e classificações desde a última sincronização chegam ao seu Mac.",
    "Quando o RockWheel estiver instalado, sincronize-o de novo: sua música volta do seu Mac. Fotos e arquivos que estão só no iPod, não."
   ],
   "windows": [
    "Sincronize-o primeiro com o iTunes: reproduções e classificações desde a última sincronização só chegam ao seu PC assim.",
    "Quando o RockWheel estiver instalado, sincronize-o de novo: sua música volta do seu PC. Fotos e arquivos que estão só no iPod, não."
   ],
   "linux": [
    "Sincronize-o primeiro com o Finder ou o iTunes, no computador com que ele sincroniza: reproduções e classificações desde a última sincronização só chegam a esse computador assim.",
    "Quando o RockWheel estiver instalado, sincronize-o lá de novo: sua música volta. Fotos e arquivos que estão só no iPod, não."
   ]
  },
  "stays": "{model, select, photo {O software da Apple fica no iPod photo, ao lado do RockWheel.} classic {O software da Apple fica no iPod classic, ao lado do RockWheel.} other {O software da Apple fica no iPod Video, ao lado do RockWheel.}}",
  "label": "Digite ERASE para confirmar",
  "note": {
   "mac": "O macOS pede sua senha antes de apagar qualquer coisa. Mantenha o iPod conectado até o RockWheel dizer que terminou.",
   "windows": "O Windows pede sua permissão antes de apagar qualquer coisa. Mantenha o iPod conectado até o RockWheel dizer que terminou.",
   "linux": "O sistema pede sua senha antes de apagar qualquer coisa. Mantenha o iPod conectado até o RockWheel dizer que terminou."
  },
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
 "classicRemountText": {
  "mac": "O volume de música do iPod está montado de um jeito que o RockWheel não consegue usar. O RockWheel o monta de novo quando você começar.",
  "windows": "O volume de música do iPod está montado de um jeito que o RockWheel não consegue usar. O RockWheel o monta de novo quando você começar.",
  "linux": "O volume de música do iPod está montado de um jeito que o RockWheel não consegue usar. O RockWheel o monta de novo quando você começar; o Linux pode pedir sua senha."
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
 "noRelease": {
  "offline": "Este computador está sem internet, então o RockWheel não pode ser baixado. Verifique a conexão com a internet e tente de novo.",
  "unreachable": "Não foi possível falar com o GitHub, então o RockWheel não pode ser baixado. Verifique a conexão com a internet e tente de novo.",
  "answered": "O GitHub respondeu com um erro (HTTP {status}), então o RockWheel não pode ser baixado. Tente de novo mais tarde."
 },
 "offers": {
  "install": "É possível instalar o RockWheel {to}. Sua música fica no iPod, e o firmware original também.",
  "rockbox": "Rockbox. Os ajustes dele ficariam em uma pasta chamada .rockbox-old.",
  "update": "Atualização {from} → {to} disponível. Seus ajustes, biblioteca e contagens de reprodução ficam como estão.",
  "up_to_date": "O iPod tem a versão mais recente, {version}.",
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
  "erase": "Apagar e instalar o RockWheel…",
  "remount": "Montar de novo e continuar"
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
  "helper": "o assistente",
  "classic": "os próprios arquivos do iPod"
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
   "doneNote": "{model, select, photo {iPod photo, pronto para a atualização} classic {iPod classic, pronto para a atualização} other {iPod Video, pronto para a atualização}}",
   "doneNoteFirst": "{model, select, photo {iPod photo, pronto para o RockWheel} classic {iPod classic, pronto para o RockWheel} other {iPod Video, pronto para o RockWheel}}"
  },
  "erase": {
   "now": "Apagando o iPod e formatando-o para Windows",
   "nowNote": "Não desconecte o iPod",
   "done": "Apagado e formatado para Windows",
   "checked": "{model, select, photo {iPod photo, formatado para Mac} classic {iPod classic, pronto para ser formatado} other {iPod Video, formatado para Mac}}"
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
  "firstNote": "{model, select, photo {Para iniciar antes o firmware original, ative a chave Hold durante a inicialização.} classic {Para iniciar antes o software da Apple, ative a chave Hold durante a inicialização.} other {Para iniciar antes o firmware original, por exemplo para vídeo, ative a chave Hold durante a inicialização.}}",
  "rewritten": "{n, plural, one {# arquivo foi gravado duas vezes: a primeira cópia não foi lida igual.} many {# de arquivos foram gravados duas vezes: a primeira cópia não foi lida igual.} other {# arquivos foram gravados duas vezes: a primeira cópia não foi lida igual.}}",
  "gamesMissing": "Estes arquivos não têm os jogos adicionais, então os jogos ficaram como estavam.",
  "button": "OK",
  "classicNote": {
   "mac": "Não escolha Atualizar nem Restaurar no Finder: Atualizar remove o carregador de inicialização do RockWheel, e Restaurar apaga o iPod.",
   "windows": "Não escolha Atualizar nem Restaurar no iTunes: Atualizar remove o carregador de inicialização do RockWheel, e Restaurar apaga o iPod.",
   "linux": "Não escolha Atualizar nem Restaurar no Finder nem no iTunes: Atualizar remove o carregador de inicialização do RockWheel, e Restaurar apaga o iPod."
  },
  "bootloaderOffered": "O carregador de inicialização deste iPod pode ainda não ser o do RockWheel: Reinstalar Carregador de Inicialização… o instala pelo modo de atualização do iPod.",
  "bootloaderIfApple": "Desconecte o iPod. Os arquivos dele estão atualizados. Se depois ele iniciar o software da Apple, Reinstalar Carregador de Inicialização… instala o carregador de inicialização do RockWheel.",
  "rockboxBootloaderStays": "Desconecte o iPod. Os arquivos dele estão atualizados, e o carregador de inicialização do Rockbox, se houver, os inicia. Reinstalar Carregador de Inicialização… o substitui pelo do RockWheel, que também é instalado se o software da Apple iniciar no lugar.",
  "descriptionUnread": {
   "mac": "O Finder vai mostrar este iPod como um modelo de 120 GB: desta vez o RockWheel não conseguiu ler como o iPod se descreve. Para corrigir, conecte-o de novo no modo de disco da Apple e abra o RockWheel.",
   "windows": "O iTunes vai mostrar este iPod como um modelo de 120 GB: desta vez o RockWheel não conseguiu ler como o iPod se descreve. Para corrigir, conecte-o de novo no modo de disco da Apple, abra o RockWheel e dê permissão quando o Windows pedir.",
   "linux": "O Finder e o iTunes vão mostrar este iPod como um modelo de 120 GB: desta vez o RockWheel não conseguiu ler como o iPod se descreve. Para corrigir, conecte-o de novo no modo de disco da Apple, abra o RockWheel e digite sua senha quando for pedida."
  },
  "descriptionUnsaved": {
   "mac": "O Finder vai mostrar este iPod como um modelo de 120 GB: o RockWheel não conseguiu salvar como o iPod se descreve.",
   "windows": "O iTunes vai mostrar este iPod como um modelo de 120 GB: o RockWheel não conseguiu salvar como o iPod se descreve.",
   "linux": "O Finder e o iTunes vão mostrar este iPod como um modelo de 120 GB: o RockWheel não conseguiu salvar como o iPod se descreve."
  }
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
   "text": "O novo formato não foi aplicado: o iPod está como estava, formatado para Mac, com sua música. Reconecte-o e tente de novo."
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
   "text": "O disco dele não está organizado como o RockWheel espera para um iPod Video, photo ou classic, então nada foi apagado. Copie o relatório para um issue."
  },
  "not_supported": {
   "head": "Este iPod não é compatível",
   "text": "O RockWheel funciona no iPod Video (5ª e 5,5ª geração), no iPod photo e no iPod classic. Nada foi alterado."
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
   },
   "classicWhy": "Atualize-o antes de instalar o RockWheel: uma atualização depois remove o carregador de inicialização do RockWheel."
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
   "text": "Conecte só o iPod com que você começou e tente de novo."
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
   "text": "{by, select, none {Feche qualquer janela do Finder aberta no iPod e clique em Continuar.} other {{by} está usando o iPod. Feche-o e clique em Continuar.}}",
   "lost": "O volume de música do iPod não foi montado de novo depois que o RockWheel o desmontou para a verificação. Conecte o iPod de novo e clique em Continuar para verificar a cópia outra vez.",
   "otherDisk": "O volume do iPod voltou em um disco que o RockWheel não consegue confirmar que seja este iPod, então nada foi lido dele. Conecte só o iPod com que você começou e clique em Continuar.",
   "busy": "O volume do iPod continuou em uso, então não foi possível desmontá-lo para a verificação, e o macOS não disse o que o estava usando. Feche qualquer app que possa estar usando o iPod e clique em Continuar."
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
  "cancelledHead": "A janela da senha foi cancelada",
  "classic_erase_failed": {
   "head": "Não foi possível apagar o iPod",
   "text": "O novo formato não pegou: o iPod está como estava, com sua música. Reconecte-o e tente de novo."
  },
  "classic_unfinished": {
   "head": "A mudança do iPod para o formato do Windows não terminou",
   "text": "O iPod está apagado. Conecte-o de novo no modo de disco da Apple e abra o RockWheel: ele formata o iPod mais uma vez. Não o formate no Windows."
  },
  "classic_damaged": {
   "head": "Não foi possível deixar o disco do iPod como estava",
   "text": "O iPod está apagado. Restaure-o no Finder ou no iTunes: isso o formata de novo, e uma sincronização traz sua música de volta. Copie o relatório para um issue."
  },
  "classic_not_seen": {
   "head": "O computador não viu o novo formato do iPod",
   "text": "O iPod está apagado e formatado para Windows. Desconecte-o, conecte-o de novo no modo de disco da Apple e abra o RockWheel: ele instala a partir daí."
  },
  "remove_failed": {
   "head": "Não foi possível remover o RockWheel",
   "text": "Nada foi alterado. Os detalhes dizem por quê."
  },
  "remove_damaged": {
   "head": "A partição do firmware do iPod pode estar danificada",
   "text": "O que foi gravado não foi lido de volta igual, e o conteúdo anterior não pôde ser recolocado. Restaure o iPod no Finder ou no iTunes: isso o apaga, e uma sincronização traz sua música de volta. Copie o relatório para um issue."
  },
  "remove_nothing": {
   "head": "Não há carregador de inicialização do RockWheel neste iPod",
   "text": "Ele já inicia o software da Apple. Nada foi alterado."
  }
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
   "always": "{games} estão sempre disponíveis.",
   "pendingOn": "Os jogos adicionais são incluídos ao instalar ou atualizar.",
   "pendingOff": "Os jogos adicionais são removidos ao instalar ou atualizar.",
   "pendingAdd": "{n, plural, one {O jogo {games} é incluído ao instalar ou atualizar.} many {Os jogos {games} são incluídos ao instalar ou atualizar.} other {Os jogos {games} são incluídos ao instalar ou atualizar.}}",
   "pendingDrop": "{n, plural, one {O jogo {games} é removido ao instalar ou atualizar.} many {Os jogos {games} são removidos ao instalar ou atualizar.} other {Os jogos {games} são removidos ao instalar ou atualizar.}}",
   "noIpod": "Conecte o iPod para escolher.",
   "noGames": "A versão mais recente não tem jogos extras para este iPod.",
   "names": {
    "2048": "2048",
    "bubbles": "Bubbles",
    "clix": "Clix",
    "reversi": "Reversi",
    "rockblox": "Rockblox",
    "sokoban": "Sokoban",
    "spacerocks": "Space Rocks",
    "sudoku": "Sudoku",
    "brickmania": "Tijolos",
    "solitaire": "Paciência",
    "jewels": "Joias",
    "minesweeper": "Campo Minado",
    "blackjack": "Blackjack"
   }
  },
  "folders": {
   "title": "Pastas de playlists",
   "text": {
    "mac": "O Finder não sincroniza as pastas de playlists com este iPod. Traga-as do Música e elas vão aparecer depois da próxima sincronização.",
    "windows": "O iTunes não sincroniza as pastas de playlists com este iPod. Traga-as do iTunes e elas vão aparecer depois da próxima sincronização."
   },
   "more": {
    "mac": "Quando você mudar as pastas, traga-as de novo. Para o iPod vão só os nomes das pastas e as playlists que elas contêm.",
    "windows": "Quando você mudar as pastas, traga-as de novo. Para o iPod vão só os nomes das pastas e as playlists que elas contêm."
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
   "needsRockWheel": "Instale o RockWheel primeiro, porque as pastas vão para a pasta própria dele no iPod.",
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
    "cantShow": "{n, plural, one {# capa não pode ser mostrada no iPod. Clique no botão abaixo para fazer uma cópia que ele consiga mostrar.} many {# capas não podem ser mostradas no iPod. Clique no botão abaixo para fazer cópias que ele consiga mostrar.} other {# capas não podem ser mostradas no iPod. Clique no botão abaixo para fazer cópias que ele consiga mostrar.}}",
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
   "leftOut": "{n, plural, one {# não coube. O iPod faz ela sozinho, se puder.} many {# não couberam. O iPod faz sozinho as que puder.} other {# não couberam. O iPod faz sozinho as que puder.}}",
   "clashing": "{n, plural, one {# imagem ficou para o iPod: ela começa e termina como outra, e o iPod as confundiria.} many {# imagens ficaram para o iPod: cada uma começa e termina como outra, e o iPod as confundiria.} other {# imagens ficaram para o iPod: cada uma começa e termina como outra, e o iPod as confundiria.}}",
   "undecodable": "{n, plural, one {Não foi possível ler # imagem.} many {Não foi possível ler # imagens.} other {Não foi possível ler # imagens.}}",
   "eject": "Ejete o iPod, e elas aparecem quando ele atualizar a biblioteca.",
   "noPictures": "Nenhuma das músicas adicionadas manualmente tem imagem, nem na música nem ao lado.",
   "allKnown": "O iPod já tem as capas de todas as músicas adicionadas manualmente.",
   "knownRest": "As outras o iPod já tem.",
   "unreadable": "Não foi possível ler as imagens destas músicas. Nada foi gravado.",
   "noRoom": "Não há espaço no iPod para as capas. Libere espaço e tente de novo. Nada foi gravado.",
   "stopped": "Parado. Nada foi gravado.",
   "needsRockWheel": "Instale o RockWheel primeiro, porque as capas vão para a pasta própria dele no iPod.",
   "errors": {
    "older": "Atualize o RockWheel primeiro: a versão neste iPod não aceita capas do computador. Nada foi gravado.",
    "read": "Não foi possível ler as músicas do iPod. Conecte-o de novo e tente outra vez. Nada foi gravado.",
    "not_allowed": "O macOS não deixa o RockWheel ler o iPod: permita em Ajustes do Sistema › Privacidade e Segurança › Arquivos e Pastas › RockWheel › Volumes Removíveis. Nada foi gravado.",
    "not_allowed_old": "O macOS não deixa o RockWheel ler o iPod: permita em Preferências do Sistema › Segurança e Privacidade › Privacidade › Arquivos e Pastas › RockWheel › Volumes Removíveis. Nada foi gravado.",
    "write": "Não foi possível gravar as capas no iPod. Conecte-o de novo e tente outra vez."
   }
  },
  "damaged": {
   "title": "Arquivos danificados",
   "none": "O iPod não notou nenhum arquivo danificado.",
   "songs": "{n, plural, one {# música está danificada.} many {# músicas estão danificadas.} other {# músicas estão danificadas.}}",
   "albums": "{n, plural, one {As capas de # álbum estão danificadas.} many {As capas de # álbuns estão danificadas.} other {As capas de # álbuns estão danificadas.}}",
   "both": "{songs, plural, one {# música} many {# músicas} other {# músicas}} e {albums, plural, one {as capas de # álbum} many {as capas de # álbuns} other {as capas de # álbuns}} estão danificadas.",
   "pictures": "{n, plural, one {O iPod não consegue ler # imagem.} many {O iPod não consegue ler # imagens.} other {O iPod não consegue ler # imagens.}}",
   "review": "Revisar…",
   "under": {
    "mac": "O RockWheel encontra arquivos danificados nos registros que o iPod escreve toda vez que você o conecta. A lista fica neste Mac.",
    "windows": "O RockWheel encontra arquivos danificados nos registros que o iPod escreve toda vez que você o conecta. A lista fica neste PC.",
    "linux": "O RockWheel encontra arquivos danificados nos registros que o iPod escreve toda vez que você o conecta. A lista fica neste computador."
   }
  },
  "language": {
   "title": "Idioma",
   "automatic": "Automático: {language}"
  }
 },
 "logs": {
  "head": "Enviar os registros do iPod",
  "sub": "O RockWheel coloca estes arquivos do iPod em um único zip na sua pasta Downloads. Quem envia o zip é você, por e-mail ou no GitHub.",
  "what": {
   "health": "erros, bateria, repouso e velocidades do processador",
   "crash": "falhas e travamentos",
   "accessory": "mensagens entre o iPod e um carro, dock ou controle remoto",
   "drive": "modelo e recursos do disco, sem o número de série",
   "older": "entradas anteriores de {name}"
  },
  "tooBig": "mais de 1 MB, fica de fora",
  "kb": "{n} KB",
  "mb": "{n} MB",
  "about": "cerca de {size}",
  "hide": "Tirar nomes de músicas e caminhos",
  "named": "{n, plural, =0 {Nenhuma linha tem nome de música, álbum ou arquivo.} one {# linha tem nome de música, álbum ou arquivo. O nome vira <song 1>, <album 1> ou algo assim.} many {# linhas têm nomes de músicas, álbuns ou arquivos. Os nomes viram <song 1>, <album 1> e assim por diante.} other {# linhas têm nomes de músicas, álbuns ou arquivos. Os nomes viram <song 1>, <album 1> e assim por diante.}}",
  "car": "Os nomes nas mensagens entre o iPod e um carro também são tirados.",
  "githubHides": "Para o GitHub, nomes de músicas e caminhos sempre são tirados.",
  "note": "O que aconteceu? (opcional)",
  "notePublic": "No GitHub, sua nota é pública. Ela vira o título e o texto da issue.",
  "placeholder": "Por exemplo: o iPod travou quando abri o Cover Flow.",
  "preview": "Mostrar o que será enviado",
  "legend": "As palavras destacadas substituem nomes. O resto está exatamente como o iPod escreveu.",
  "legendRaw": "Isto está exatamente como o iPod escreveu.",
  "ways": "Um e-mail vai só para o autor do RockWheel. Qualquer pessoa pode ler uma issue do GitHub e os registros nela.",
  "cancel": "Cancelar",
  "github": "Abrir issue no GitHub",
  "email": "Criar e-mail",
  "done": "OK",
  "reading": "Lendo os registros no iPod…",
  "busy": "Espere o RockWheel terminar com o iPod e tente de novo.",
  "readFailed": "Não foi possível ler os registros do iPod. Conecte-o de novo e tente outra vez.",
  "none": "Este iPod ainda não tem registros.",
  "saveFailed": "Não foi possível salvar o zip na sua pasta Downloads.",
  "saved": "{hidden, select, yes {{zip} está em Downloads, sem nomes de músicas nem caminhos.} other {{zip} está em Downloads, com os registros exatamente como o iPod escreveu.}}",
  "mail": {
   "head": "Seu e-mail está pronto",
   "composed": {
    "mac": "O Mail tem uma mensagem nova para o autor do RockWheel, com o zip e sua nota. Confira a mensagem e clique em Enviar no Mail.",
    "windows": "Seu programa de e-mail tem uma mensagem nova para o autor do RockWheel, com o zip e sua nota. Confira a mensagem e envie."
   },
   "composedNote": "Seu programa de e-mail tem uma mensagem nova para o autor do RockWheel, com sua nota. Confira a mensagem e envie.",
   "ifMissing": "Se o zip não estiver na mensagem, arraste-o da pasta Downloads.",
   "dragIn": "Arraste o zip da pasta Downloads para a mensagem.",
   "anyAccount": "Você também pode enviar o zip de qualquer conta de e-mail para {address}.",
   "noApp": "Nenhum programa de e-mail abriu. Envie o zip de qualquer conta de e-mail para {address}."
  },
  "issue": {
   "head": "Termine a issue no GitHub",
   "opened": "Uma issue nova está aberta no seu navegador. Sua nota, o modelo do iPod e as duas versões já estão preenchidos.",
   "noBrowser": "O navegador não abriu. Crie uma issue em {address} e arraste o zip para o texto dela.",
   "steps": [
    "Entre no GitHub se ele pedir.",
    "Arraste o zip da pasta Downloads para o texto da issue.",
    "Clique em Create."
   ],
   "publicHead": "A issue é pública.",
   "public": "Qualquer pessoa pode lê-la, junto com os registros, por isso nomes de músicas e caminhos sempre são tirados para o GitHub."
  }
 },
 "report": {
  "head": "Arquivos danificados no iPod",
  "sub": "{since, select, none {Quando você corrige um arquivo, ele sai desta lista após a próxima atualização da biblioteca do iPod.} other {Encontrados pelo iPod desde {since}. Quando você corrige um arquivo, ele sai desta lista após a próxima atualização da biblioteca do iPod.}}",
  "synced": "Sincronizada",
  "syncedSongs": "{n, plural, one {# música sincronizada} many {# músicas sincronizadas} other {# músicas sincronizadas}}",
  "how": "{how, select, before {parou antes de qualquer som} after {parou depois de começar a tocar} other {as tags não puderam ser lidas}}",
  "now": "{now, select, gone {apagado desde então} other {substituído desde então}}",
  "picture": "{p, select, folder {a imagem da pasta} other {a imagem dentro da música}}",
  "frozeFile": "Um arquivo {format} de {size}",
  "songs": "{n, plural, one {# música} many {# músicas} other {# músicas}}",
  "songsNamed": "{n, plural, one {# música nomeada} many {# músicas nomeadas} other {# músicas nomeadas}}",
  "allOf": "{n, plural, =1 {a única música dela} one {todas as # músicas} many {todas as # músicas} other {todas as # músicas}}",
  "ofIts": "{n} de {total, plural, one {# música} many {# músicas} other {# músicas}} dela",
  "more": {
   "songs": "{n, plural, one {Mostrar mais # música} many {Mostrar mais # músicas} other {Mostrar mais # músicas}}",
   "files": "{n, plural, one {Mostrar mais # arquivo} many {Mostrar mais # arquivos} other {Mostrar mais # arquivos}}",
   "albums": "{n, plural, one {Mostrar mais # álbum} many {Mostrar mais # álbuns} other {Mostrar mais # álbuns}}",
   "pictures": "{n, plural, one {Mostrar mais # imagem} many {Mostrar mais # imagens} other {Mostrar mais # imagens}}"
  },
  "named": {
   "plays": "{n, plural, one {O iPod nomeia só algumas músicas por vez, então mais # reprodução que falhou ficou sem nome.} many {O iPod nomeia só algumas músicas por vez, então mais # reproduções que falharam ficaram sem nome.} other {O iPod nomeia só algumas músicas por vez, então mais # reproduções que falharam ficaram sem nome.}}",
   "albums": "{total, plural, one {O iPod nomeou {n} de # álbum. Uma reconstrução o corrige.} many {O iPod nomeou os {n} primeiros dos # álbuns. Uma reconstrução corrige todos.} other {O iPod nomeou os {n} primeiros dos # álbuns. Uma reconstrução corrige todos.}}",
   "some": "{total, plural, one {O iPod nomeou {n} de #. Ele nomeia só alguns por vez. Corrija estes e ejete o iPod. Depois da atualização da biblioteca, conecte-o de novo para ver os próximos.} many {O iPod nomeou {n} dos #. Ele nomeia só alguns por vez. Corrija estes e ejete o iPod. Depois da atualização da biblioteca, conecte-o de novo para ver os próximos.} other {O iPod nomeou {n} dos #. Ele nomeia só alguns por vez. Corrija estes e ejete o iPod. Depois da atualização da biblioteca, conecte-o de novo para ver os próximos.}}",
   "list": "{total, plural, one {A lista do iPod nomeia {n} de #. Depois que você corrigir estes, a próxima atualização da biblioteca lista o resto.} many {A lista do iPod nomeia {n} dos #. Depois que você corrigir estes, a próxima atualização da biblioteca lista o resto.} other {A lista do iPod nomeia {n} dos #. Depois que você corrigir estes, a próxima atualização da biblioteca lista o resto.}}"
  },
  "groups": {
   "left_out": {
    "title": "Músicas fora da biblioteca",
    "text": "{n, plural, one {O iPod não consegue ler as tags dela, por isso não a mostra em Música. Ela foi copiada para o iPod sem sincronizar.} many {O iPod não consegue ler as tags delas, por isso não as mostra em Música. Elas foram copiadas para o iPod sem sincronizar.} other {O iPod não consegue ler as tags delas, por isso não as mostra em Música. Elas foram copiadas para o iPod sem sincronizar.}}",
    "advice": "Coloque uma cópia em bom estado no lugar ou apague o arquivo. O iPod o lê de novo na próxima atualização da biblioteca."
   },
   "not_played": {
    "title": "Músicas que não tocaram",
    "text": "{n, plural, one {O iPod não conseguiu tocá-la por causa de um erro no arquivo.} many {O iPod não conseguiu tocá-las por causa de erros nos arquivos.} other {O iPod não conseguiu tocá-las por causa de erros nos arquivos.}}",
    "advice": {
     "mac": "{has, select, synced {Toque a música no Música neste Mac. Se ela também não tocar lá, a própria música está danificada, então substitua-a no Música e sincronize. Se tocar, envie os registros do iPod.} sideloaded {Coloque uma cópia em bom estado no lugar ou apague o arquivo.} other {Toque uma música sincronizada no Música neste Mac. Se ela também não tocar lá, a própria música está danificada, então substitua-a no Música e sincronize. Se tocar, envie os registros do iPod. Substitua um arquivo adicionado manualmente por uma cópia em bom estado ou apague-o.}}",
     "windows": "{has, select, synced {Toque a música no iTunes neste PC. Se ela também não tocar lá, a própria música está danificada, então substitua-a no iTunes e sincronize. Se tocar, envie os registros do iPod.} sideloaded {Coloque uma cópia em bom estado no lugar ou apague o arquivo.} other {Toque uma música sincronizada no iTunes neste PC. Se ela também não tocar lá, a própria música está danificada, então substitua-a no iTunes e sincronize. Se tocar, envie os registros do iPod. Substitua um arquivo adicionado manualmente por uma cópia em bom estado ou apague-o.}}",
     "linux": "{has, select, synced {Toque a música no app que você usa para sincronizar. Se ela também não tocar lá, a própria música está danificada, então substitua-a lá e sincronize. Se tocar, envie os registros do iPod.} sideloaded {Coloque uma cópia em bom estado no lugar ou apague o arquivo.} other {Toque uma música sincronizada no app que você usa para sincronizar. Se ela também não tocar lá, a própria música está danificada, então substitua-a lá e sincronize. Se tocar, envie os registros do iPod. Substitua um arquivo adicionado manualmente por uma cópia em bom estado ou apague-o.}}"
    }
   },
   "froze": {
    "title": "Arquivos em que o iPod travou",
    "text": "{n, plural, one {O iPod travou ou reiniciou enquanto lia as tags deste arquivo. Agora ele deixa o arquivo fora da biblioteca até que mude.} many {O iPod travou ou reiniciou enquanto lia as tags destes arquivos. Agora ele os deixa fora da biblioteca até que mudem.} other {O iPod travou ou reiniciou enquanto lia as tags destes arquivos. Agora ele os deixa fora da biblioteca até que mudem.}}",
    "advice": "Coloque uma cópia em bom estado no lugar ou apague o arquivo."
   },
   "noise": {
    "title": "Álbuns com capas sincronizadas danificadas",
    "text": "{n, plural, one {Algumas das capas sincronizadas no iPod para este álbum estão danificadas. O iPod mostra outra cópia em bom estado de uma capa se tiver, e nenhuma capa se não tiver.} many {Algumas das capas sincronizadas no iPod para estes álbuns estão danificadas. O iPod mostra outra cópia em bom estado de uma capa se tiver, e nenhuma capa se não tiver.} other {Algumas das capas sincronizadas no iPod para estes álbuns estão danificadas. O iPod mostra outra cópia em bom estado de uma capa se tiver, e nenhuma capa se não tiver.}}",
    "advice": "Escolha «Refazer Capas Sincronizadas» no iPod e sincronize. Essa sincronização copia todas as capas de novo e pode demorar um pouco."
   },
   "cant_show": {
    "title": "Capas que o iPod não consegue mostrar",
    "text": "{n, plural, one {Esta música adicionada manualmente tem a imagem em PNG ou JPEG progressivo, e o iPod não mostra esses formatos.} many {Estas músicas adicionadas manualmente têm as imagens em PNG ou JPEG progressivo, e o iPod não mostra esses formatos.} other {Estas músicas adicionadas manualmente têm as imagens em PNG ou JPEG progressivo, e o iPod não mostra esses formatos.}}",
    "advice": "O RockWheel pode fazer cópias que o iPod consegue mostrar."
   },
   "pictures": {
    "title": "Imagens que o iPod não consegue ler",
    "text": "{n, plural, one {Esta imagem de uma música adicionada manualmente está danificada ou em um formato que o iPod não lê.} many {Estas imagens de músicas adicionadas manualmente estão danificadas ou em um formato que o iPod não lê.} other {Estas imagens de músicas adicionadas manualmente estão danificadas ou em um formato que o iPod não lê.}}",
    "advice": "Abra a imagem em um editor de imagens e salve-a de novo como JPEG."
   }
  },
  "unplugged": "{n, plural, one {O iPod foi desconectado uma vez sem ejetar depois que o computador gravou nele. Ejete-o antes de desconectar, porque um arquivo que ainda está sendo gravado pode se danificar.} many {O iPod foi desconectado # vezes sem ejetar depois que o computador gravou nele. Ejete-o antes de desconectar, porque um arquivo que ainda está sendo gravado pode se danificar.} other {O iPod foi desconectado # vezes sem ejetar depois que o computador gravou nele. Ejete-o antes de desconectar, porque um arquivo que ainda está sendo gravado pode se danificar.}}",
  "limits": "Esta lista tem só o que o iPod notou. Um MP3 continua tocando depois de uma parte danificada, e o iPod só encontra outras músicas danificadas quando as toca."
 },
 "lastfm": {
  "send": "Enviar minhas reproduções para o Last.fm",
  "text": {
   "mac": "Quando você conecta um iPod com o RockWheel, as músicas que ele tocou vão para sua conta do Last.fm. Enquanto isso estiver ativado, o RockWheel mantém um ícone na barra de menus.",
   "windows": "Quando você conecta um iPod com o RockWheel, as músicas que ele tocou vão para sua conta do Last.fm. Enquanto isso estiver ativado, o RockWheel mantém um ícone na área de notificação."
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
 "listenbrainz": {
  "send": "Enviar minhas reproduções para o ListenBrainz",
  "text": {
   "mac": "Quando você conecta um iPod com o RockWheel, as músicas que ele tocou vão para sua conta do ListenBrainz. Enquanto isso estiver ativado, o RockWheel mantém um ícone na barra de menus.",
   "windows": "Quando você conecta um iPod com o RockWheel, as músicas que ele tocou vão para sua conta do ListenBrainz. Enquanto isso estiver ativado, o RockWheel mantém um ícone na área de notificação.",
   "linux": "Envie as músicas que seu iPod com RockWheel tocou para o ListenBrainz ou importe suas reproduções anteriores para o Histórico de Audição."
  },
  "tokenLabel": "Token de usuário",
  "tokenHelp": "Copie seu User Token nas configurações do ListenBrainz.",
  "openSettings": "Abrir configurações do ListenBrainz",
  "showToken": "Mostrar",
  "hideToken": "Ocultar",
  "serverLabel": "URL do servidor (opcional)",
  "save": "Entrar",
  "saving": "Verificando…",
  "cancel": "Cancelar",
  "tokenRequired": "Digite seu token de usuário do ListenBrainz.",
  "serverInvalid": "Digite uma URL iniciando com https:// ou http://, ou deixe em branco.",
  "signInFailed": "Não foi possível entrar: {error}",
  "failed": "Não foi possível enviar: {error}",
  "signedIn": "Conectado como {name}",
  "signedInAt": "Conectado como {name} ({by})",
  "signOut": "Sair do ListenBrainz",
  "sendNow": "Enviar Agora",
  "sending": "Enviando reproduções para o ListenBrainz…",
  "importButton": "Importar histórico para o iPod",
  "importing": "Importando reproduções…",
  "importingCount": "Importando reproduções… {n}",
  "imported": "{n} reproduções ({total} faixas) importadas para o iPod. Ejete-o para atualizar o Histórico.",
  "importedEmpty": "Nenhuma reprodução a partir de 2000 foi encontrada nesta conta.",
  "importFailed": "Não foi possível importar o histórico: {error}",
  "needsIpod": "Conecte um iPod com RockWheel para enviar ou importar reproduções."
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
  "network": "Ao abrir, ele pergunta ao GitHub qual é a versão mais recente do RockWheel e a versão mais nova deste app. Só baixa os arquivos dessa versão, e uma nova versão do app quando você escolhe Atualizar. O próprio RockWheel não envia nada sobre você, este computador ou seu iPod. Quando você escolhe «Enviar registros», ele salva os registros do iPod em um zip em Downloads e abre um e-mail ou uma issue no GitHub com sua nota, o modelo do iPod, as versões do RockWheel no iPod e deste app, e o sistema operacional deste computador. Quem envia é você. Com “Enviar minhas reproduções para o Last.fm” ativado, as músicas que seu iPod tocou vão para sua conta do Last.fm.",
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
  "aside_title": "Renomear a pasta .rockbox?",
  "aside_text": "A pasta .rockbox deste iPod não é do RockWheel. Ela será renomeada para .rockbox-old- seguido da data de hoje e continuará no iPod. Os ajustes e o banco de dados dela não passarão para o RockWheel.",
  "aside_rename": "Renomear e instalar",
  "aside_cancel": "Cancelar",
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
  "menu_help": "Ajuda",
  "menu_send_logs": "Enviar registros do iPod…",
  "prompt_remove": "O RockWheel quer remover o carregador de inicialização dele do disco do seu iPod."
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
 "digitGroup": "1.234 12.345",
 "modelClassic": "iPod classic",
 "classicMacText": {
  "windows": "O RockWheel precisa do formato do Windows (FAT32). Mudar para ele apaga tudo no iPod; quando o RockWheel estiver instalado, uma sincronização com o iTunes traz sua música de volta.",
  "linux": "O RockWheel precisa do formato do Windows (FAT32). Mudar para ele apaga tudo no iPod; quando o RockWheel estiver instalado, uma sincronização com o Finder em um Mac ou com o iTunes em um PC traz sua música de volta."
 },
 "misplacedHead": "O volume de música deste iPod não está onde o iPod classic precisa",
 "misplacedText": "O RockWheel só inicia a partir do lugar onde a Apple coloca o volume. Formatá-lo de novo ali apaga tudo no iPod.",
 "diskModeHead": "Inicie primeiro o iPod no modo de disco da Apple",
 "diskModeText": "Desligue o iPod (mantenha Play pressionado). Ligue-o e mantenha pressionados logo em seguida o botão central e Play até aparecer a tela do modo de disco. Depois conecte-o.",
 "unfinishedHead": "A mudança do iPod para o formato do Windows não terminou",
 "unfinishedText": "O RockWheel pode fazê-la de novo; isso apaga o iPod. Não o formate no Windows.",
 "versionAsk": {
  "head": "O RockWheel não conseguiu ler qual software da Apple este iPod tem",
  "text": "No iPod, abra Ajustes › Sobre. A linha Versão deve dizer {needs}.",
  "yes": "Diz {needs}"
 },
 "bootloaderReplace": "O carregador de inicialização do RockWheel substitui o do Rockbox: ele inicia em silêncio, e Hold inicia o software da Apple.",
 "bootloaderReplaceLater": "O carregador de inicialização do Rockbox, se o iPod tiver, fica até você escolher Reinstalar Carregador de Inicialização… depois que os arquivos forem copiados. O do RockWheel inicia em silêncio, e Hold inicia o software da Apple.",
 "reinstall": {
  "button": "Reinstalar Carregador de Inicialização…"
 },
 "remove": {
  "button": "Remover RockWheel…",
  "head": "Remover o RockWheel deste iPod?",
  "text": {
   "mac": "O iPod voltará a iniciar o software da Apple. Sua música fica. A pasta do RockWheel também fica: apague-a no Finder se quiser.",
   "windows": "O iPod voltará a iniciar o software da Apple. Sua música fica. A pasta do RockWheel também fica: apague-a no Explorador de Arquivos se quiser.",
   "linux": "O iPod voltará a iniciar o software da Apple. Sua música fica. A pasta do RockWheel também fica: apague-a no seu gerenciador de arquivos se quiser."
  },
  "go": "Remover",
  "done": "O RockWheel foi removido",
  "doneText": "De agora em diante o iPod inicia o software da Apple. Sua música continua nele."
 },
 "dfu": {
  "head": "Coloque o iPod no modo de atualização",
  "why": "O carregador de inicialização do RockWheel vai para a memória própria do iPod, ao lado do software da Apple.",
  "whyRemove": "O carregador de inicialização do RockWheel sai da memória própria do iPod, e o software da Apple inicia como antes.",
  "steps": [
   "Mantenha o iPod conectado.",
   "Ative a chave Hold e desative-a.",
   "Mantenha pressionados Menu e o botão central. Depois de uns 6 segundos o iPod reinicia.",
   "Continue segurando por mais uns 8 segundos, até a tela ficar preta. Depois solte."
  ],
  "waiting": "Esperando o iPod no modo de atualização…",
  "release": "Solte os botões.",
  "sending": "Enviando o carregador de inicialização do RockWheel",
  "sendingRemove": "Retirando o carregador de inicialização do RockWheel",
  "listen": "Você vai ouvir um bipe agudo e curto, depois dois bipes, grave e agudo, e o iPod reinicia.",
  "restarting": "O iPod está reiniciando",
  "done": "O carregador de inicialização do RockWheel está instalado",
  "linuxAsk": "O sistema pede sua senha uma vez, para que o RockWheel possa usar o modo de atualização do iPod até este computador reiniciar.",
  "refused": "O iPod não aceitou o carregador de inicialização e inicia como antes. Você ouviu um tom grave, ou dois?",
  "oneTone": "Um Tom",
  "twoTones": "Dois Tons",
  "refusedOne": "Nada foi alterado. Mantenha pressionados Menu e o botão central até o iPod reiniciar e tente de novo.",
  "refusedTwo": "Não há espaço para ele na memória do iPod. Envie os registros; nada foi alterado.",
  "outcomes": {
   "taken_over": {
    "mac": "Seu Mac assumiu o iPod primeiro. Um instante depois que um iPod entra no modo de atualização, o macOS carrega nele a recuperação da Apple, e o RockWheel não consegue mais usá-lo. Nada foi alterado. Mantenha pressionados Menu e o botão central até o iPod reiniciar e tente de novo.",
    "windows": "Seu PC assumiu o iPod primeiro. Um instante depois que um iPod entra no modo de atualização, o Windows carrega nele a recuperação da Apple, e o RockWheel não consegue mais usá-lo. Nada foi alterado. Mantenha pressionados Menu e o botão central até o iPod reiniciar e tente de novo."
   },
   "not_sent": "O carregador de inicialização não chegou ao iPod. Nada foi alterado. Mantenha pressionados Menu e o botão central até o iPod reiniciar e tente de novo.",
   "damaged": "A memória de inicialização do iPod pode estar danificada. Restaure-o no Finder ou no iTunes: isso o apaga. Sua música volta com uma sincronização.",
   "no_return": "O iPod não voltou. Se a tela dele mostra o RockWheel, o carregador de inicialização está instalado: escolha Sincronizar nele, ou defina Ajustes › Conexões › USB como Sincronizar.",
   "no_device": "O iPod não apareceu no modo de atualização. Tente os passos de novo.",
   "driver_missing": "O Windows não tem driver para o modo de atualização do iPod. Instale o iTunes pelo site da Apple e tente de novo.",
   "permission": "O RockWheel não teve permissão para usar o modo de atualização do iPod.",
   "several_devices": "Há mais de um dispositivo no modo de atualização. Deixe conectado só este iPod e tente de novo.",
   "other_ipod": "Outro iPod estava conectado, então nada foi enviado. Deixe conectado só este iPod e tente de novo.",
   "wrong_image": "O carregador de inicialização destes arquivos não é um dos que este RockWheel envia. Nada foi alterado."
  }
 }
});
