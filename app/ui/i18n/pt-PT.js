// RockWheel's window in pt-PT: its catalog (i18n.js explains the format).
// The object given to I18N.add is strict JSON: the tests read it as such.
"use strict";
I18N.add("pt-PT", {
 "checkButton": "Verificar iPod",
 "checking": "A verificar…",
 "fromFolder": "Instalar a partir de uma pasta…",
 "footChecks": "Procura novas versões ao abrir",
 "about": "Acerca",
 "sendLogs": "Enviar registos…",
 "showIn": {
  "mac": "Mostrar no Finder",
  "windows": "Mostrar no Explorador de Ficheiros",
  "linux": "Mostrar na pasta"
 },
 "download": "Descarregamento de {mb} MB",
 "searching": "A procurar o iPod…",
 "connectHead": "Ligue o iPod",
 "connectText": {
  "mac": "Ligue-o com o respetivo cabo. Com o firmware original deve aparecer no Finder; se não aparecer, ative primeiro no Finder a sua utilização como disco.",
  "windows": "Ligue-o com o respetivo cabo. Com o firmware original deve aparecer no Explorador de Ficheiros; se não aparecer, ative primeiro para ele «Ativar utilização como disco» no iTunes.",
  "linux": "Ligue-o com o respetivo cabo. Com o firmware original deve aparecer no gestor de ficheiros; se não aparecer, ative primeiro a utilização como disco no Finder de um Mac ou no iTunes de um PC."
 },
 "moreHead": "Está ligado mais do que um iPod",
 "moreText": "{n, plural, one {Está ligado # iPod. Deixe ligado apenas aquele onde vai instalar.} many {Estão ligados # de iPods. Deixe ligado apenas aquele onde vai instalar.} other {Estão ligados # iPods. Deixe ligado apenas aquele onde vai instalar.}}",
 "macHead": {
  "mac": "Este iPod está formatado para Mac",
  "windows": "Este iPod não está formatado para Windows"
 },
 "macText": {
  "mac": "O RockWheel precisa do formato do Windows (FAT32). A mudança apaga tudo no iPod; quando o RockWheel estiver instalado, uma sincronização com o Finder devolve a sua música.",
  "windows": "O RockWheel precisa do formato Windows (FAT32). Restaure o iPod no iTunes neste PC: fica em FAT32, mas é apagado. Sincronize-o primeiro e depois instale o RockWheel.",
  "linux": "O RockWheel precisa do formato do Windows (FAT32), e no Linux esta app ainda não consegue mudar o formato. Restaure o iPod no iTunes de um PC com Windows (isso formata-o como FAT32 e apaga-o), ou mude o formato com o RockWheel num Mac. Depois instale o RockWheel."
 },
 "eraseHint": "Nada é apagado até escrever ERASE no ecrã seguinte.",
 "erase": {
  "head": "Apagar este iPod para o RockWheel?",
  "text": "{name, select, none {Passar o iPod para o formato do Windows (FAT32) apaga tudo o que contém: música, fotografias, podcasts e quaisquer ficheiros que lá guarde.} other {Passar “{name}” para o formato do Windows (FAT32) apaga tudo o que contém: música, fotografias, podcasts e quaisquer ficheiros que lá guarde.}}",
  "steps": {
   "mac": [
    "Sincronize-o primeiro com o Finder: só assim as reproduções e classificações desde a última sincronização chegam ao seu Mac.",
    "Quando o RockWheel estiver instalado, sincronize-o novamente: a sua música volta do Mac. As fotografias e os ficheiros que só estão no iPod não voltam."
   ],
   "windows": [
    "Sincronize-o primeiro com o iTunes: as reproduções e as classificações desde a última sincronização só chegam ao seu PC assim.",
    "Quando o RockWheel estiver instalado, sincronize-o novamente: a sua música volta do PC. As fotografias e os ficheiros que só estão no iPod não voltam."
   ],
   "linux": [
    "Sincronize-o primeiro com o Finder ou o iTunes, no computador com que sincroniza: as reproduções e as classificações desde a última sincronização só chegam a esse computador assim.",
    "Quando o RockWheel estiver instalado, sincronize-o lá novamente: a sua música volta. As fotografias e os ficheiros que só estão no iPod não voltam."
   ]
  },
  "stays": "{model, select, photo {O software da Apple fica no iPod photo, ao lado do RockWheel.} classic {O software da Apple fica no iPod classic, ao lado do RockWheel.} other {O software da Apple fica no iPod Video, ao lado do RockWheel.}}",
  "label": "Escreva ERASE para confirmar",
  "note": {
   "mac": "O macOS pede a sua palavra-passe antes de apagar o que quer que seja. Mantenha o iPod ligado até o RockWheel dizer que terminou.",
   "windows": "O Windows pede a sua autorização antes de apagar o que quer que seja. Mantenha o iPod ligado até o RockWheel dizer que terminou.",
   "linux": "O sistema pede a sua palavra-passe antes de apagar o que quer que seja. Mantenha o iPod ligado até o RockWheel dizer que terminou."
  },
  "cancel": "Cancelar",
  "button": "Apagar e instalar"
 },
 "noVolumeHead": "O volume de música do iPod não está presente",
 "noVolumeText": {
  "mac": "O Mac vê o iPod, mas não montou o volume de música. Aguarde um momento, ou desligue-o e volte a ligá-lo. Se mesmo assim não aparecer, por exemplo depois de um apagamento que não terminou, restaure o iPod no Finder: selecione-o e clique em Restaurar iPod.",
  "windows": "O Windows vê o iPod, mas não lhe atribuiu letra de unidade. Pode estar formatado para Mac: «Verificar iPod» dirá.",
  "linux": "O Linux vê o iPod, mas não montou o volume de música. Abra o iPod no gestor de ficheiros, ou desligue-o e volte a ligá-lo."
 },
 "cantReadText": {
  "mac": "O RockWheel não tem permissão para ler o iPod. Permita-o em Definições do Sistema › Privacidade e segurança › Ficheiros e pastas › Volumes amovíveis.",
  "windows": "O RockWheel não conseguiu ler a unidade do iPod.",
  "linux": "O RockWheel não conseguiu ler a unidade do iPod."
 },
 "classicRemountText": {
  "mac": "O volume de música do iPod está montado de forma que o RockWheel não o pode usar. O RockWheel volta a montá-lo quando começar.",
  "windows": "O volume de música do iPod está montado de forma que o RockWheel não o pode usar. O RockWheel volta a montá-lo quando começar.",
  "linux": "O volume de música do iPod está montado de forma que o RockWheel não o pode usar. O RockWheel volta a montá-lo quando começar; o Linux pode pedir a sua palavra-passe."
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
 "kindStock": "Apenas o firmware original",
 "kindDev": "Versão de desenvolvimento",
 "kindUnfinished": "Atualização por terminar",
 "kindOther": "Firmware para outro leitor ({target})",
 "noRockWheel": "Nenhum",
 "versionUnknown": "Desconhecida",
 "latestUnknown": "—",
 "latestOffline": "Não foi possível verificar",
 "latestChecking": "A verificar…",
 "noRelease": {
  "offline": "Este computador não está ligado à internet, por isso o RockWheel não pode ser descarregado. Verifique a ligação à internet e tente novamente.",
  "unreachable": "Não foi possível contactar o GitHub, por isso o RockWheel não pode ser descarregado. Verifique a ligação à internet e tente novamente.",
  "answered": "O GitHub respondeu com um erro (HTTP {status}), por isso o RockWheel não pode ser descarregado. Tente novamente mais tarde."
 },
 "offers": {
  "install": "É possível instalar o RockWheel {to}. A sua música fica no iPod, e o firmware original também.",
  "rockbox": "Rockbox. As respetivas definições ficariam numa pasta chamada .rockbox-old.",
  "update": "Atualização {from} → {to} disponível. As suas definições, biblioteca e contagens de reprodução ficam como estão.",
  "up_to_date": "O iPod tem a versão mais recente, {version}.",
  "newer": "{version} é mais recente do que a última versão publicada, {latest}.",
  "development_build": "Uma versão de desenvolvimento: não lhe é proposta nenhuma versão por si só.",
  "unknown_version": "RockWheel, mas não é possível ler a versão.",
  "no_release": "",
  "not_supported": "Este iPod não é suportado: o RockWheel funciona no iPod Video (5.ª e 5,5.ª geração) e no iPod photo.",
  "no_build": "A versão mais recente, {version}, não tem o RockWheel para este iPod.",
  "finish": "A atualização para {to} não terminou. Até terminar, o iPod arranca a versão anterior."
 },
 "go": {
  "install": "Instalar RockWheel {to}",
  "update": "Atualizar para {to}",
  "reinstall": "Reinstalar {version}",
  "finish": "Terminar a atualização para {to}",
  "erase": "Apagar e instalar o RockWheel…",
  "remount": "Voltar a montar e continuar"
 },
 "passwordNote": {
  "mac": "O macOS pede a sua palavra-passe para ler o disco do iPod. «Verificar iPod» não escreve nada.",
  "windows": "O Windows pede a sua autorização para ler o disco do iPod. «Verificar iPod» não escreve nada.",
  "linux": "O sistema pede a sua palavra-passe para abrir o disco do iPod. «Verificar iPod» não escreve nada."
 },
 "goNote": {
  "mac": "O macOS pede a sua palavra-passe uma vez, para verificar o disco do iPod.",
  "windows": "O Windows pede a sua autorização uma vez, para verificar o disco do iPod.",
  "linux": "O sistema pede a sua palavra-passe para abrir o disco do iPod."
 },
 "cancelledNote": {
  "mac": "Cancelado. Nada foi alterado.",
  "windows": "Cancelado. Nada foi alterado.",
  "linux": "Cancelado. Nada foi alterado. Se ainda não definiu uma palavra-passe para esta conta, como numa Steam Deck nova, abra o Konsole e escreva passwd."
 },
 "resultHead": "Resultados da verificação",
 "resultRaw": "O relatório completo",
 "cancelled": {
  "mac": "A verificação foi cancelada. Nada foi lido.",
  "windows": "A verificação foi cancelada. Nada foi lido.",
  "linux": "A verificação foi cancelada. Nada foi lido. Se ainda não definiu uma palavra-passe para esta conta, como numa Steam Deck nova, abra o Konsole e escreva passwd."
 },
 "failed": "A verificação falhou: {error}",
 "rows": {
  "model": "Modelo",
  "format": "Formato",
  "bootloader": "Carregador de arranque",
  "partition": "Partição do firmware",
  "sector": "Tamanho do setor",
  "osos": "Imagem principal do firmware",
  "next": "Imagem seguinte",
  "gap": "Espaço após o carregador",
  "maxBoot": "Maior carregador no lugar",
  "method": "Lido através de",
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
  "classic": "os próprios ficheiros do iPod"
 },
 "run": {
  "headUpdate": "A atualizar para {version}",
  "headFinish": "A terminar a atualização para {version}",
  "headFolder": "A instalar a partir de uma pasta",
  "sub": "Mantenha o iPod ligado.",
  "files": {
   "now": "A descarregar {version}",
   "nowFolder": "A verificar os ficheiros",
   "done": "Descarregado e verificado",
   "doneFolder": "Ficheiros verificados"
  },
  "ipod": {
   "now": "A verificar o iPod",
   "nowNote": {
    "mac": "O macOS pede a sua palavra-passe",
    "windows": "O Windows pede autorização",
    "linux": "O sistema pede a sua palavra-passe"
   },
   "done": "iPod verificado",
   "doneNote": "{model, select, photo {iPod photo, pronto para a atualização} classic {iPod classic, pronto para a atualização} other {iPod Video, pronto para a atualização}}",
   "doneNoteFirst": "{model, select, photo {iPod photo, pronto para o RockWheel} classic {iPod classic, pronto para o RockWheel} other {iPod Video, pronto para o RockWheel}}"
  },
  "erase": {
   "now": "A apagar o iPod e a formatá-lo para Windows",
   "nowNote": "Não desligue o iPod",
   "done": "Apagado e formatado para Windows",
   "checked": "{model, select, photo {iPod photo, formatado para Mac} classic {iPod classic, pronto para ser formatado} other {iPod Video, formatado para Mac}}"
  },
  "prepare": {
   "now": "A preparar o iPod para arrancar o RockWheel",
   "nowNote": {
    "mac": "",
    "windows": "O Windows volta a pedir autorização"
   },
   "done": "iPod pronto para arrancar o RockWheel",
   "doneNote": "O firmware próprio do iPod também fica"
  },
  "copy": "A copiar o RockWheel {version}",
  "check": "A verificar a cópia",
  "eject": {
   "mac": "A ejetar",
   "windows": "A remover em segurança"
  },
  "filesOf": "{total, plural, one {{done} de # ficheiro} many {{done} de # de ficheiros} other {{done} de # ficheiros}}",
  "mbOf": "{done} de {total} MB",
  "stop": "Parar",
  "stopping": "Vai parar após este ficheiro…"
 },
 "done": {
  "head": "O RockWheel {version} está no seu iPod",
  "ejected": {
   "mac": "O iPod foi ejetado.",
   "windows": "O iPod foi removido em segurança."
  },
  "next": "Desligue o iPod. Reinicia sozinho com {version}.",
  "firstSteps": {
   "mac": [
    "Desligue o iPod. Se não reiniciar sozinho, mantenha premidos Menu e o botão central até reiniciar.",
    "Volte a ligá-lo. Aparece no Finder como iPod: sincronize a sua música a partir daí. Não escolha Restaurar no Finder: isso apaga o iPod e remove o RockWheel.",
    "Desligue-o. A biblioteca é carregada enquanto a barra de progresso avança."
   ],
   "windows": [
    "Desligue o iPod. Se não reiniciar sozinho, mantenha premidos Menu e o botão central até reiniciar.",
    "Volte a ligá-lo. Aparece no iTunes como iPod: sincronize a sua música a partir daí. Não escolha Restaurar no iTunes: isso apaga o iPod e remove o RockWheel.",
    "Desligue-o. A biblioteca é carregada enquanto a barra de progresso avança."
   ],
   "linux": [
    "Desligue o iPod. Se não reiniciar sozinho, mantenha premidos Menu e o botão central até reiniciar.",
    "Volte a ligá-lo. Sincronize a sua música com o Finder de um Mac ou o iTunes de um PC, ou copie músicas para ele no gestor de ficheiros: o iPod adiciona-as à biblioteca. Não o restaure: isso apaga o iPod e remove o RockWheel.",
    "Desligue-o. A biblioteca é carregada enquanto a barra de progresso avança."
   ]
  },
  "convertedStep": "Volte a ligá-lo. Aparece no Finder como iPod: sincronize-o aí, e a sua música volta do Mac. Não escolha Restaurar no Finder: isso apaga o iPod e remove o RockWheel.",
  "firstNote": "{model, select, photo {Para arrancar antes o firmware original, ative o interruptor Hold durante o arranque.} classic {Para arrancar antes o software da Apple, ative o interruptor Hold durante o arranque.} other {Para arrancar antes o firmware original, por exemplo para vídeo, ative o interruptor Hold durante o arranque.}}",
  "rewritten": "{n, plural, one {# ficheiro foi escrito duas vezes: a primeira cópia não foi lida igual.} many {# de ficheiros foram escritos duas vezes: a primeira cópia não foi lida igual.} other {# ficheiros foram escritos duas vezes: a primeira cópia não foi lida igual.}}",
  "gamesMissing": "Estes ficheiros não têm os jogos adicionais, por isso os jogos ficaram como estavam.",
  "button": "OK",
  "classicNote": {
   "mac": "Não escolha Atualizar nem Restaurar no Finder: Atualizar remove o carregador de arranque do RockWheel, e Restaurar apaga o iPod.",
   "windows": "Não escolha Atualizar nem Restaurar no iTunes: Atualizar remove o carregador de arranque do RockWheel, e Restaurar apaga o iPod.",
   "linux": "Não escolha Atualizar nem Restaurar no Finder nem no iTunes: Atualizar remove o carregador de arranque do RockWheel, e Restaurar apaga o iPod."
  },
  "bootloaderOffered": "O carregador de arranque deste iPod pode ainda não ser o do RockWheel: Reinstalar carregador de arranque… instala-o pelo modo de atualização do iPod.",
  "bootloaderIfApple": "Desligue o iPod. Os ficheiros dele estão atualizados. Se depois iniciar o software da Apple, Reinstalar carregador de arranque… instala o carregador de arranque do RockWheel.",
  "rockboxBootloaderStays": "Desligue o iPod. Os ficheiros dele estão atualizados, e o carregador de arranque do Rockbox, se existir, inicia-os. Reinstalar carregador de arranque… substitui-o pelo do RockWheel, que também é instalado se, em vez disso, arrancar o software da Apple.",
  "descriptionUnread": {
   "mac": "O Finder vai mostrar este iPod como um modelo de 120 GB: desta vez o RockWheel não conseguiu ler como o iPod se descreve. Para corrigir, volte a ligá-lo no modo de disco da Apple e abra o RockWheel.",
   "windows": "O iTunes vai mostrar este iPod como um modelo de 120 GB: desta vez o RockWheel não conseguiu ler como o iPod se descreve. Para corrigir, volte a ligá-lo no modo de disco da Apple, abra o RockWheel e dê autorização quando o Windows a pedir.",
   "linux": "O Finder e o iTunes vão mostrar este iPod como um modelo de 120 GB: desta vez o RockWheel não conseguiu ler como o iPod se descreve. Para corrigir, volte a ligá-lo no modo de disco da Apple, abra o RockWheel e escreva a sua palavra-passe quando for pedida."
  },
  "descriptionUnsaved": {
   "mac": "O Finder vai mostrar este iPod como um modelo de 120 GB: o RockWheel não conseguiu guardar como o iPod se descreve.",
   "windows": "O iTunes vai mostrar este iPod como um modelo de 120 GB: o RockWheel não conseguiu guardar como o iPod se descreve.",
   "linux": "O Finder e o iTunes vão mostrar este iPod como um modelo de 120 GB: o RockWheel não conseguiu guardar como o iPod se descreve."
  }
 },
 "errors": {
  "no_room": {
   "head": "O iPod precisa de mais {short_mb} MB de espaço livre",
   "text": {
    "mac": "Liberte algum espaço (remova alguns álbuns no Finder) e tente novamente. Nada foi alterado no iPod.",
    "windows": "Liberte algum espaço (remova alguns álbuns no iTunes) e tente novamente. Nada foi alterado no iPod.",
    "linux": "Liberte algum espaço (remova alguma música do iPod) e tente novamente. Nada foi alterado no iPod."
   }
  },
  "download": {
   "head": "Não foi possível descarregar o RockWheel",
   "text": "Verifique a ligação à internet e prima Continuar."
  },
  "damaged": {
   "head": "A descarga está danificada",
   "text": "As somas de verificação não coincidem, por isso nada foi copiado. Tente novamente mais tarde."
  },
  "unknown_bootloader": {
   "head": "O carregador de arranque não é o esperado",
   "text": "O carregador de arranque da versão não é um dos que a app conhece. Nada foi copiado."
  },
  "missing": {
   "head": "Essa pasta não tem o RockWheel para este iPod",
   "text": "Escolha a pasta de uma versão do RockWheel, ou uma pasta de compilação com o rockbox.zip."
  },
  "no_build": {
   "head": "Esta versão não tem o RockWheel para este iPod",
   "text": "Instale a partir de uma pasta com o RockWheel para este iPod, ou aguarde uma versão que o tenha. Nada foi alterado."
  },
  "archive": {
   "head": "Não é possível ler os ficheiros",
   "text": "O arquivo do firmware está danificado ou não é o RockWheel para este iPod. Nada foi copiado."
  },
  "files": {
   "head": "Não é possível ler os ficheiros",
   "text": "Copie o relatório para reportar o problema."
  },
  "no_ipod": {
   "head": "O iPod não está ligado",
   "text": "Ligue-o e prima Continuar."
  },
  "no_volume": {
   "head": "O volume de música do iPod não está presente",
   "text": "Aguarde um momento, ou desligue o iPod e volte a ligá-lo; depois prima Continuar."
  },
  "more_than_one": {
   "head": "Está ligado mais do que um iPod",
   "text": "Deixe ligado apenas aquele onde vai instalar."
  },
  "mac_formatted": {
   "head": {
    "mac": "Este iPod está formatado para Mac",
    "windows": "Este iPod não está formatado para Windows"
   },
   "text": {
    "mac": "O RockWheel precisa do formato do Windows (FAT32). Volte atrás e escolha Apagar e instalar o RockWheel… para o mudar. Nada foi alterado.",
    "windows": "O RockWheel precisa do formato Windows (FAT32). Restaure o iPod no iTunes neste PC: fica em FAT32, mas é apagado. Nada foi alterado.",
    "linux": "O RockWheel precisa do formato do Windows (FAT32), e no Linux esta app ainda não consegue mudar o formato. Restaure o iPod no iTunes de um PC com Windows, ou mude o formato com o RockWheel num Mac. Nada foi alterado."
   }
  },
  "erase_failed": {
   "head": "Não foi possível apagar o iPod",
   "text": "O novo formato não ficou gravado: o iPod está como estava, formatado para Mac, com a sua música. Volte a ligá-lo e tente novamente."
  },
  "erase_half": {
   "head": "O iPod ficou meio apagado",
   "text": "O disco já não tem nenhum dos formatos completo. Restaure-o no Finder: selecione o iPod e clique em Restaurar iPod, o que lhe devolve o software da Apple e o formato Mac. Depois abra novamente o RockWheel. Se o Finder não vir o iPod, coloque-o primeiro no modo de disco: mantenha Menu e Select até reiniciar, depois Select e Play."
  },
  "format_failed": {
   "head": "Não foi possível formatar o iPod",
   "text": "Está apagado e não foi possível gravar o novo volume de música. Restaure-o no Finder: selecione o iPod e clique em Restaurar iPod. Depois abra novamente o RockWheel."
  },
  "erase_not_seen": {
   "head": "O Mac não viu o novo formato do iPod",
   "text": "O iPod está apagado e formatado para Windows, e o software da Apple continua a arrancar nele. Desligue-o, volte a ligá-lo e abra o RockWheel: a instalação continua a partir daí. Quando o RockWheel estiver instalado, sincronize o iPod com o Finder para recuperar a sua música."
  },
  "convert_refused": {
   "head": "O RockWheel não consegue mudar o formato deste iPod",
   "text": "O disco não está organizado como o RockWheel espera para um iPod Video, photo ou classic, por isso nada foi apagado. Copie o relatório para um issue."
  },
  "not_supported": {
   "head": "Este iPod não é suportado",
   "text": "O RockWheel funciona no iPod Video (5.ª e 5,5.ª geração), no iPod photo e no iPod classic. Nada foi alterado."
  },
  "not_supported_layout": {
   "head": "Este iPod não é suportado",
   "text": {
    "mac": "O RockWheel funciona no iPod Video (5.ª e 5,5.ª geração) e no iPod photo, e o disco deste iPod não está organizado como o deles. Se for um deles, restaure-o no Finder (isso apaga-o) e depois instale o RockWheel. Nada foi alterado.",
    "windows": "O RockWheel funciona no iPod Video (5.ª e 5,5.ª geração) e no iPod photo, e o disco deste iPod não está organizado como o deles. Se for um deles, restaure-o no iTunes ou no Apple Devices (isso apaga-o) e depois instale o RockWheel. Nada foi alterado.",
    "linux": "O RockWheel funciona no iPod Video (5.ª e 5,5.ª geração) e no iPod photo, e o disco deste iPod não está organizado como o deles. Se for um deles, restaure-o no Finder de um Mac ou no iTunes de um PC (isso apaga-o) e depois instale o RockWheel. Nada foi alterado."
   }
  },
  "old_firmware": {
   "head": "Este iPod precisa primeiro do software mais recente da Apple",
   "text": {
    "mac": "Tem o software {has} da Apple, e o RockWheel precisa do {needs}. Selecione o iPod no Finder e clique em Atualizar, não em Restaurar: atualizar mantém a sua música. Depois abra o RockWheel novamente. Nada foi alterado.",
    "windows": "Tem o software {has} da Apple, e o RockWheel precisa do {needs}. Selecione o iPod no iTunes e clique em Atualizar, não em Restaurar: atualizar mantém a sua música. Depois abra o RockWheel novamente. Nada foi alterado.",
    "linux": "Tem o software {has} da Apple, e o RockWheel precisa do {needs}. Selecione o iPod no Finder de um Mac ou no iTunes de um PC e clique em Atualizar, não em Restaurar: atualizar mantém a sua música. Depois abra o RockWheel novamente. Nada foi alterado."
   },
   "classicWhy": "Atualize-o antes de instalar o RockWheel: uma atualização posterior remove o carregador de arranque do RockWheel."
  },
  "unreadable": {
   "head": "Não é possível ler o iPod",
   "text": "Volte a ligá-lo e prima Continuar."
  },
  "not_allowed": {
   "head": "A palavra-passe não foi aceite",
   "text": {
    "mac": "É necessária a palavra-passe de um administrador para ler e preparar o disco do iPod. Nada foi alterado.",
    "windows": "É necessária a palavra-passe de um administrador para ler e preparar o disco do iPod. Nada foi alterado.",
    "linux": "É necessária a palavra-passe de um administrador para ler e preparar o disco do iPod. Nada foi alterado. Se ainda não definiu uma palavra-passe para esta conta, como numa Steam Deck nova, abra o Konsole e escreva passwd."
   }
  },
  "no_password": {
   "head": "O sistema não conseguiu pedir a sua palavra-passe",
   "text": "Abrir o disco do iPod requer a sua palavra-passe. Numa Steam Deck, defina uma primeiro: abra o Konsole e escreva passwd. Depois tente novamente. Nada foi alterado."
  },
  "no_udisks": {
   "head": "O RockWheel precisa do udisks2",
   "text": "Encontra e abre o iPod através do udisks2, que não está a funcionar neste computador. Instale o pacote udisks2 do seu sistema, ou instale o RockWheel com o script num terminal."
  },
  "no_bootloader_file": {
   "head": "Estes ficheiros não podem preparar um iPod novo",
   "text": "Uma primeira instalação precisa do bootloader da versão para este iPod. Escolha a pasta de uma versão, ou instale a versão mais recente. Nada foi alterado."
  },
  "prepare_refused": {
   "head": "Não é possível preparar o iPod",
   "text": "O firmware não está organizado como esperado. Copie o relatório para reportar o problema. Nada foi alterado."
  },
  "restore_ipod": {
   "head": "O RockWheel não pode ser instalado no firmware deste iPod",
   "text": {
    "mac": "A partição do firmware está organizada de uma forma que o instalador não consegue alterar com segurança, por isso nada foi alterado. Restaurar o iPod no Finder volta a organizá-la: selecione-o e clique em Restaurar iPod. Isso apaga o iPod e remove as alterações que outras aplicações fizeram ao software da Apple que tem; depois volte a sincronizar a sua música. Em seguida instale o RockWheel.",
    "windows": "A partição do firmware está organizada de uma forma que o instalador não consegue alterar com segurança, por isso nada foi alterado. Restaurar o iPod no iTunes ou no Apple Devices volta a organizá-la. Isso apaga o iPod e remove as alterações que outras aplicações fizeram ao software da Apple que tem; depois volte a sincronizar a sua música. Em seguida instale o RockWheel.",
    "linux": "A partição de firmware está organizada de uma forma que o instalador não consegue mudar com segurança, por isso nada foi alterado. Restaurar o iPod no Finder de um Mac ou no iTunes de um PC volta a organizá-la. Isso apaga o iPod e remove as alterações que outras apps fizeram ao software da Apple; depois volte a pôr a sua música. Em seguida instale o RockWheel."
   }
  },
  "cut_short": {
   "head": "A última instalação foi interrompida",
   "text": {
    "mac": "A cópia neste computador do que essa instalação alterou está danificada ou em falta, por isso o RockWheel não a consegue terminar nem anular. O firmware do iPod pode estar alterado a meio: restaure o iPod no Finder (selecione-o e clique em Restaurar iPod; isso apaga-o) e depois instale o RockWheel.",
    "windows": "A cópia neste computador do que essa instalação alterou está danificada ou em falta, por isso o RockWheel não a consegue terminar nem anular. O firmware do iPod pode estar alterado a meio: restaure o iPod no iTunes ou no Apple Devices (isso apaga-o) e depois instale o RockWheel.",
    "linux": "A cópia neste computador do que essa instalação alterou está danificada ou em falta, por isso o RockWheel não a consegue concluir nem desfazer. O firmware do iPod pode estar alterado a meio: restaure o iPod no Finder de um Mac ou no iTunes de um PC (isso apaga-o) e depois instale o RockWheel."
   }
  },
  "backup": {
   "head": "O RockWheel não conseguiu guardar uma cópia de segurança",
   "text": "Primeiro guarda neste computador uma cópia do que altera, e não conseguiu. Nada foi alterado."
  },
  "backup_room": {
   "head": "Não há espaço para a cópia de segurança neste computador",
   "text": "Antes de alterar o iPod, o RockWheel guarda neste computador uma cópia do que altera, e para isso precisa de {short_mb} MB livres. Liberte algum espaço e prima Continuar. Nada foi alterado."
  },
  "unmount": {
   "head": "O iPod está em uso",
   "text": "{by, select, none {Feche qualquer janela aberta no iPod e prima Continuar. Nada foi alterado.} other {{by} está a usar o iPod. Feche-o e prima Continuar. Nada foi alterado.}}"
  },
  "rolled_back": {
   "head": "Não foi possível preparar o iPod",
   "text": "O que foi escrito não foi lido igual, por isso o RockWheel repôs o iPod como estava. Volte a ligá-lo e prima Continuar para tentar novamente."
  },
  "restore_failed": {
   "head": "O iPod ficou meio preparado",
   "text": "O RockWheel guardou neste computador o que alterou. Volte a ligar o iPod e prima Continuar: primeiro termina ou desfaz a alteração. Se entretanto o iPod não arrancar, o modo de disco continua a funcionar: mantenha premidos o botão central e Play enquanto reinicia."
  },
  "backup_copy": {
   "head": "O RockWheel não conseguiu guardar a sua cópia de segurança",
   "text": "A cópia de segurança do iPod não pôde ser copiada para a pasta da app, por isso ficou onde o relatório indica. Copie o relatório para reportar o problema."
  },
  "fda_refused": {
   "head": "O macOS continua a recusar o disco do iPod",
   "text": "O acesso total ao disco está ativado, e mesmo assim o macOS não deixou o RockWheel chegar ao disco do iPod. Copie o relatório para reportar o problema. Nada foi alterado."
  },
  "prepare_failed": {
   "head": "Não foi possível preparar o iPod",
   "text": "Nada foi alterado no iPod. Os detalhes indicam porquê; prima Continuar para tentar novamente, e copie o relatório se voltar a acontecer."
  },
  "check_unknown": {
   "head": "Não foi possível ler o disco do iPod",
   "text": "Volte a ligar o iPod e prima Continuar. Nada foi alterado."
  },
  "check_failed": {
   "head": "Não foi possível verificar o iPod",
   "text": "Volte a ligar o iPod e prima Continuar. Nada foi alterado."
  },
  "ipod_changed": {
   "head": "O iPod mudou",
   "text": "Ligue apenas o iPod com que começou e tente novamente."
  },
  "write": {
   "head": "A cópia parou",
   "text": "Volte a ligar o iPod e prima Continuar: a atualização prossegue a partir daqui. Até lá, o iPod arranca a versão anterior."
  },
  "full": {
   "head": "O iPod está cheio",
   "text": "Liberte algum espaço e prima Continuar. Até lá, o iPod arranca a versão anterior."
  },
  "read": {
   "head": "Não foi possível voltar a ler a cópia",
   "text": "Volte a ligar o iPod e prima Continuar para a verificar novamente."
  },
  "remount": {
   "head": "Não foi possível verificar a cópia",
   "text": "{by, select, none {Feche qualquer janela do Finder aberta no iPod e prima Continuar.} other {{by} está a usar o iPod. Feche-o e prima Continuar.}}",
   "lost": "O volume de música do iPod não voltou a ser montado depois de o RockWheel o desmontar para a verificação. Volte a ligar o iPod e prima Continuar para verificar novamente a cópia.",
   "otherDisk": "O volume do iPod voltou num disco que o RockWheel não consegue confirmar que seja este iPod, por isso nada foi lido dele. Ligue apenas o iPod com que começou e prima Continuar.",
   "busy": "O volume do iPod continuou em uso, por isso não foi possível desmontá-lo para a verificação, e o macOS não indicou o que o estava a usar. Feche qualquer app que possa estar a usar o iPod e prima Continuar."
  },
  "mismatch": {
   "head": "A cópia não coincidiu, duas vezes",
   "text": "Um ficheiro foi lido de forma diferente depois de ser escrito de novo. O iPod pode ter um problema de disco: copie o relatório para reportar o problema e depois prima Continuar para tentar mais uma vez."
  },
  "generic": {
   "head": "Algo correu mal",
   "text": "Copie o relatório para reportar o problema."
  },
  "afterErase": "O iPod está apagado e tem agora o formato do Windows; o software da Apple continua a arrancar nele. Prima Continuar para instalar o RockWheel. Quando estiver instalado, sincronize o iPod com o Finder para recuperar a sua música.",
  "erasedNote": "O iPod já está apagado e tem o formato do Windows: quando o RockWheel estiver instalado, sincronize-o com o Finder para recuperar a sua música.",
  "nothingChanged": "Nada foi alterado.",
  "cancelledHead": "A janela da palavra-passe foi cancelada",
  "classic_erase_failed": {
   "head": "Não foi possível apagar o iPod",
   "text": "O novo formato não pegou: o iPod está como estava, com a sua música. Volte a ligá-lo e tente novamente."
  },
  "classic_unfinished": {
   "head": "A mudança do iPod para o formato do Windows não terminou",
   "text": "O iPod está apagado. Volte a ligá-lo no modo de disco da Apple e abra o RockWheel: formata o iPod mais uma vez. Não o formate no Windows."
  },
  "classic_damaged": {
   "head": "Não foi possível repor o disco do iPod como estava",
   "text": "O iPod está apagado. Restaure-o no Finder ou no iTunes: isso formata-o de novo, e uma sincronização traz a sua música de volta. Copie o relatório para um issue."
  },
  "classic_not_seen": {
   "head": "O computador não viu o novo formato do iPod",
   "text": "O iPod está apagado e formatado para Windows. Desligue-o, volte a ligá-lo no modo de disco da Apple e abra o RockWheel: instala a partir daí."
  },
  "remove_failed": {
   "head": "Não foi possível remover o RockWheel",
   "text": "Nada foi alterado. Os detalhes dizem porquê."
  },
  "remove_damaged": {
   "head": "A partição do firmware do iPod pode estar danificada",
   "text": "O que foi escrito não foi lido de volta igual, e o conteúdo anterior não pôde ser reposto. Restaure o iPod no Finder ou no iTunes: isso apaga-o, e uma sincronização traz a sua música de volta. Copie o relatório para um issue."
  },
  "remove_nothing": {
   "head": "Não há nenhum carregador de arranque do RockWheel neste iPod",
   "text": "Já arranca o software da Apple. Nada foi alterado."
  }
 },
 "stopped": {
  "head": "Parado",
  "text": "A atualização não terminou. Até terminar, o iPod arranca a versão anterior. A app vai propor terminá-la da próxima vez.",
  "textEarly": "Nada foi alterado no iPod."
 },
 "copyReport": "Copiar relatório",
 "copied": "Copiado",
 "continueButton": "Continuar",
 "finishButton": "Terminar a atualização",
 "back": "Voltar",
 "details": "Detalhes",
 "fda": {
  "head": "Permita que o RockWheel chegue ao disco do iPod",
  "text": "O macOS não deixou o RockWheel ler nem preparar o disco do iPod, nem com a sua palavra-passe. Precisa do acesso total ao disco uma vez:",
  "steps": [
   "Abra Definições do Sistema › Privacidade e segurança › Acesso total ao disco.",
   "Ative o RockWheel. Se não estiver na lista, adicione-o com +: está em Aplicações.",
   "Se o macOS pedir para sair do RockWheel, aceite e volte a abri-lo.",
   "Prima Tentar novamente."
  ],
  "open": "Abrir Definições",
  "again": "Tentar novamente",
  "note": "O RockWheel só o usa para o disco do iPod. Depois pode voltar a desativar o acesso."
 },
 "options": {
  "head": "Opções",
  "games": {
   "title": "Jogos adicionais",
   "text": "Oito jogos do Rockbox em Extras › Jogos, atualizados com cada atualização.",
   "always": "{games} estão sempre disponíveis.",
   "pendingOn": "Os jogos adicionais são acrescentados ao instalar ou atualizar.",
   "pendingOff": "Os jogos adicionais são removidos ao instalar ou atualizar.",
   "pendingAdd": "{n, plural, one {O jogo {games} é acrescentado ao instalar ou atualizar.} many {Os jogos {games} são acrescentados ao instalar ou atualizar.} other {Os jogos {games} são acrescentados ao instalar ou atualizar.}}",
   "pendingDrop": "{n, plural, one {O jogo {games} é removido ao instalar ou atualizar.} many {Os jogos {games} são removidos ao instalar ou atualizar.} other {Os jogos {games} são removidos ao instalar ou atualizar.}}",
   "noIpod": "Ligue o iPod para escolher.",
   "noGames": "A versão mais recente não tem jogos extra para este iPod.",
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
    "solitaire": "Solitário",
    "jewels": "Joias",
    "minesweeper": "Caça-minas",
    "blackjack": "Blackjack"
   }
  },
  "folders": {
   "title": "Pastas de listas",
   "text": {
    "mac": "O Finder não sincroniza as pastas de listas com este iPod. Traga-as da Música e aparecerão depois da próxima sincronização.",
    "windows": "O iTunes não sincroniza as pastas de listas com este iPod. Traga-as do iTunes e aparecerão depois da próxima sincronização."
   },
   "more": {
    "mac": "Quando alterar as pastas, volte a trazê-las. Para o iPod só vão os nomes das pastas e as listas que contêm.",
    "windows": "Quando alterar as pastas, volte a trazê-las. Para o iPod só vão os nomes das pastas e as listas que contêm."
   },
   "hint": {
    "mac": "O macOS pergunta uma vez se o RockWheel pode ler as suas listas na Música.",
    "windows": "É preciso o iTunes do site da Apple: o da Microsoft Store não pode ser lido."
   },
   "go": {
    "mac": "Trazer da Música",
    "windows": "Trazer do iTunes"
   },
   "reading": {
    "mac": "A ler as suas listas na Música…",
    "windows": "A ler as suas listas no iTunes…"
   },
   "done": "{folders, plural, one {# pasta com {playlists, plural, one {# lista} many {# de listas} other {# listas}} foi para o iPod. Aparecerá depois da próxima sincronização.} many {# de pastas com {playlists, plural, one {# lista} many {# de listas} other {# listas}} foram para o iPod. Aparecerão depois da próxima sincronização.} other {# pastas com {playlists, plural, one {# lista} many {# de listas} other {# listas}} foram para o iPod. Aparecerão depois da próxima sincronização.}}",
   "none": {
    "mac": "A Música não tem pastas de listas, por isso nada foi escrito: o iPod mantém as pastas que tem. Se a Música acabou de abrir, aguarde que a biblioteca carregue e tente novamente.",
    "windows": "O iTunes não tem pastas de listas, por isso nada foi escrito: o iPod mantém as pastas que tem. Se o iTunes acabou de abrir, aguarde que a biblioteca carregue e tente novamente."
   },
   "needsRockWheel": "Instale primeiro o RockWheel, porque as pastas vão para a pasta própria dele no iPod.",
   "openAutomation": "Abrir Definições",
   "errors": {
    "not_allowed": {
     "mac": "O RockWheel não tem permissão para ler a Música. Em Definições do Sistema › Privacidade e segurança › Automação, ative a Música sob o RockWheel e tente novamente. Nada foi escrito.",
     "windows": "O iTunes recusou. Nada foi escrito."
    },
    "no_answer": {
     "mac": "A Música não respondeu. Abra a Música, feche qualquer janela que mostre e tente novamente. Nada foi escrito.",
     "windows": "O iTunes não respondeu. Abra o iTunes, feche qualquer janela que mostre e tente novamente. Nada foi escrito."
    },
    "no_itunes": "Não foi possível contactar o iTunes. Instale o iTunes a partir do site da Apple (o da Microsoft Store não pode ser lido), abra-o uma vez e tente novamente. Nada foi escrito.",
    "unreadable": {
     "mac": "Não foi possível ler a resposta da Música. Nada foi escrito.",
     "windows": "Não foi possível ler a resposta do iTunes. Nada foi escrito."
    },
    "failed": {
     "mac": "A leitura das listas na Música falhou. Nada foi escrito.",
     "windows": "A leitura das listas no iTunes falhou. Nada foi escrito."
    },
    "no_rockwheel": "Instale primeiro o RockWheel: as pastas vão para a pasta própria dele no iPod. Nada foi escrito.",
    "no_ipod": "Ligue o iPod e tente novamente. Nada foi escrito.",
    "more_than_one": "Está ligado mais do que um iPod. Deixe apenas um e tente novamente. Nada foi escrito.",
    "mac_formatted": "Este iPod precisa primeiro do formato Windows (FAT32). Nada foi escrito.",
    "no_volume": "O volume de música do iPod não está presente. Aguarde um momento e tente novamente. Nada foi escrito.",
    "ipod_changed": "O iPod mudou enquanto as listas eram lidas. Volte a ligá-lo e tente novamente. Nada foi escrito.",
    "write": "Não foi possível escrever as pastas no iPod. Volte a ligá-lo e traga-as de novo.",
    "generic": "Algo correu mal. Nada foi escrito."
   }
  },
  "covers": {
   "title": "Capas",
   "line": {
    "awaitingSync": "As capas ainda não foram sincronizadas. Sincronize o iPod.",
    "waiting": "{n, plural, one {# capa ainda não foi sincronizada. Sincronize novamente.} many {# capas ainda não foram sincronizadas. Sincronize novamente.} other {# capas ainda não foram sincronizadas. Sincronize novamente.}}",
    "cantShow": "{n, plural, one {# capa não pode ser mostrada no iPod. Clique no botão abaixo para fazer uma cópia que ele consiga mostrar.} many {# capas não podem ser mostradas no iPod. Clique no botão abaixo para fazer cópias que ele consiga mostrar.} other {# capas não podem ser mostradas no iPod. Clique no botão abaixo para fazer cópias que ele consiga mostrar.}}",
    "noArtwork": {
     "mac": "{n, plural, one {# música não tem capa na Música. Adicione a capa na Música e sincronize.} many {# músicas não têm capa na Música. Adicione a capa na Música e sincronize.} other {# músicas não têm capa na Música. Adicione a capa na Música e sincronize.}}",
     "windows": "{n, plural, one {# música não tem capa no iTunes. Adicione a capa no iTunes e sincronize.} many {# músicas não têm capa no iTunes. Adicione a capa no iTunes e sincronize.} other {# músicas não têm capa no iTunes. Adicione a capa no iTunes e sincronize.}}",
     "linux": "{n, plural, one {# música não tem capa na aplicação com que sincroniza. Adicione a capa aí e sincronize.} many {# músicas não têm capa na aplicação com que sincroniza. Adicione a capa aí e sincronize.} other {# músicas não têm capa na aplicação com que sincroniza. Adicione a capa aí e sincronize.}}"
    },
    "blurry": "Algumas capas parecem desfocadas no menu principal. Escolha «Refazer capas sincronizadas» no iPod e sincronize.",
    "allFine": "Todas as capas estão no iPod."
   },
   "go": "Fazer capas para músicas adicionadas manualmente",
   "goCount": "{n, plural, one {Fazer capas para # música adicionada manualmente} many {Fazer capas para # músicas adicionadas manualmente} other {Fazer capas para # músicas adicionadas manualmente}}",
   "synced": "As músicas sincronizadas recebem as capas do computador.",
   "allSynced": "Todas as músicas deste iPod estão sincronizadas. As capas vêm do computador."
  },
  "extcovers": {
   "hint": "As imagens vêm das próprias músicas, ou de cover.jpg ou folder.jpg ao lado delas.",
   "stop": "Parar",
   "stopping": "A parar…",
   "reading": "A ler as músicas do iPod…",
   "readingCount": "A ler as músicas do iPod… {done} de {total}",
   "making": "A fazer capas… {done} de {total}",
   "writing": "A escrever as capas no iPod…",
   "done": "{n, plural, one {# capa foi para o iPod.} many {# capas foram para o iPod.} other {# capas foram para o iPod.}}",
   "leftOut": "{n, plural, one {# não coube. O iPod fá-la sozinho, se puder.} many {# não couberam. O iPod faz sozinho as que puder.} other {# não couberam. O iPod faz sozinho as que puder.}}",
   "clashing": "{n, plural, one {# imagem ficou para o iPod: começa e acaba como outra, e o iPod confundi-las-ia.} many {# imagens ficaram para o iPod: cada uma começa e acaba como outra, e o iPod confundi-las-ia.} other {# imagens ficaram para o iPod: cada uma começa e acaba como outra, e o iPod confundi-las-ia.}}",
   "undecodable": "{n, plural, one {Não foi possível ler # imagem.} many {Não foi possível ler # imagens.} other {Não foi possível ler # imagens.}}",
   "eject": "Ejete-o e elas aparecem quando ele tiver atualizado a biblioteca.",
   "noPictures": "Nenhuma das músicas adicionadas manualmente tem imagem, nem na música nem ao lado.",
   "allKnown": "O iPod já tem as capas de todas as músicas adicionadas manualmente.",
   "knownRest": "As restantes o iPod já tem.",
   "unreadable": "Não foi possível ler as imagens destas músicas. Nada foi escrito.",
   "noRoom": "Não há espaço no iPod para as capas. Liberte espaço e tente novamente. Nada foi escrito.",
   "stopped": "Parado. Nada foi escrito.",
   "needsRockWheel": "Instale primeiro o RockWheel, porque as capas vão para a pasta própria dele no iPod.",
   "errors": {
    "older": "Atualize primeiro o RockWheel: a versão neste iPod não aceita capas do computador. Nada foi escrito.",
    "read": "Não foi possível ler as músicas do iPod. Volte a ligá-lo e tente novamente. Nada foi escrito.",
    "not_allowed": "O macOS não deixa o RockWheel ler o iPod: permita em Definições do Sistema › Privacidade e segurança › Ficheiros e pastas › RockWheel › Volumes amovíveis. Nada foi escrito.",
    "not_allowed_old": "O macOS não deixa o RockWheel ler o iPod: permita em Preferências do Sistema › Segurança e privacidade › Privacidade › Ficheiros e pastas › RockWheel › Volumes amovíveis. Nada foi escrito.",
    "write": "Não foi possível escrever as capas no iPod. Volte a ligá-lo e tente novamente."
   }
  },
  "damaged": {
   "title": "Ficheiros danificados",
   "none": "O iPod não notou nenhum ficheiro danificado.",
   "songs": "{n, plural, one {# música está danificada.} many {# músicas estão danificadas.} other {# músicas estão danificadas.}}",
   "albums": "{n, plural, one {As capas de # álbum estão danificadas.} many {As capas de # álbuns estão danificadas.} other {As capas de # álbuns estão danificadas.}}",
   "both": "{songs, plural, one {# música} many {# músicas} other {# músicas}} e {albums, plural, one {as capas de # álbum} many {as capas de # álbuns} other {as capas de # álbuns}} estão danificadas.",
   "pictures": "{n, plural, one {O iPod não consegue ler # imagem.} many {O iPod não consegue ler # imagens.} other {O iPod não consegue ler # imagens.}}",
   "review": "Rever…",
   "under": {
    "mac": "O RockWheel encontra os ficheiros danificados nos registos que o iPod escreve sempre que o liga. A lista fica neste Mac.",
    "windows": "O RockWheel encontra os ficheiros danificados nos registos que o iPod escreve sempre que o liga. A lista fica neste PC.",
    "linux": "O RockWheel encontra os ficheiros danificados nos registos que o iPod escreve sempre que o liga. A lista fica neste computador."
   }
  },
  "language": {
   "title": "Idioma",
   "automatic": "Automático: {language}"
  }
 },
 "logs": {
  "head": "Enviar os registos do iPod",
  "sub": "O RockWheel coloca estes ficheiros do iPod num único zip na sua pasta Transferências. O zip é enviado por si, por e-mail ou no GitHub.",
  "what": {
   "health": "erros, bateria, repouso e velocidades do processador",
   "crash": "falhas e bloqueios",
   "accessory": "mensagens entre o iPod e um carro, dock ou comando",
   "drive": "modelo e recursos do disco, sem o número de série",
   "older": "entradas anteriores de {name}"
  },
  "tooBig": "mais de 1 MB, fica de fora",
  "kb": "{n} KB",
  "mb": "{n} MB",
  "about": "cerca de {size}",
  "hide": "Retirar nomes de músicas e caminhos",
  "named": "{n, plural, =0 {Nenhuma linha tem nome de música, álbum ou ficheiro.} one {# linha tem nome de música, álbum ou ficheiro. O nome passa a <song 1>, <album 1> ou semelhante.} many {# linhas têm nomes de músicas, álbuns ou ficheiros. Os nomes passam a <song 1>, <album 1> e assim sucessivamente.} other {# linhas têm nomes de músicas, álbuns ou ficheiros. Os nomes passam a <song 1>, <album 1> e assim sucessivamente.}}",
  "car": "Os nomes nas mensagens entre o iPod e um carro também são retirados.",
  "githubHides": "Para o GitHub, nomes de músicas e caminhos são sempre retirados.",
  "note": "O que aconteceu? (opcional)",
  "notePublic": "No GitHub, a sua nota é pública. Passa a ser o título e o texto da issue.",
  "placeholder": "Por exemplo: o iPod bloqueou quando abri o Cover Flow.",
  "preview": "Mostrar o que vai ser enviado",
  "legend": "As palavras destacadas substituem nomes. O resto está exatamente como o iPod escreveu.",
  "legendRaw": "Isto está exatamente como o iPod escreveu.",
  "ways": "Um e-mail vai só para o autor do RockWheel. Qualquer pessoa pode ler uma issue do GitHub e os registos nela.",
  "cancel": "Cancelar",
  "github": "Abrir issue no GitHub",
  "email": "Criar e-mail",
  "done": "Concluído",
  "reading": "A ler os registos no iPod…",
  "busy": "Aguarde até o RockWheel terminar com o iPod e tente novamente.",
  "readFailed": "Não foi possível ler os registos do iPod. Ligue-o novamente e tente outra vez.",
  "none": "Este iPod ainda não tem registos.",
  "saveFailed": "Não foi possível guardar o zip na sua pasta Transferências.",
  "saved": "{hidden, select, yes {{zip} está em Transferências, sem nomes de músicas nem caminhos.} other {{zip} está em Transferências, com os registos exatamente como o iPod escreveu.}}",
  "mail": {
   "head": "O seu e-mail está pronto",
   "composed": {
    "mac": "O Mail tem uma mensagem nova para o autor do RockWheel, com o zip e a sua nota. Verifique a mensagem e clique em Enviar no Mail.",
    "windows": "O seu programa de e-mail tem uma mensagem nova para o autor do RockWheel, com o zip e a sua nota. Verifique a mensagem e envie-a."
   },
   "composedNote": "O seu programa de e-mail tem uma mensagem nova para o autor do RockWheel, com a sua nota. Verifique a mensagem e envie-a.",
   "ifMissing": "Se o zip não estiver na mensagem, arraste-o da pasta Transferências.",
   "dragIn": "Arraste o zip da pasta Transferências para a mensagem.",
   "anyAccount": "Também pode enviar o zip de qualquer conta de e-mail para {address}.",
   "noApp": "Nenhum programa de e-mail foi aberto. Envie o zip de qualquer conta de e-mail para {address}."
  },
  "issue": {
   "head": "Conclua a issue no GitHub",
   "opened": "Uma issue nova está aberta no seu navegador. A sua nota, o modelo do iPod e as duas versões já estão preenchidos.",
   "noBrowser": "O navegador não foi aberto. Crie uma issue em {address} e arraste o zip para o texto dela.",
   "steps": [
    "Inicie sessão no GitHub se for pedido.",
    "Arraste o zip da pasta Transferências para o texto da issue.",
    "Clique em Create."
   ],
   "publicHead": "A issue é pública.",
   "public": "Qualquer pessoa pode lê-la, junto com os registos, por isso nomes de músicas e caminhos são sempre retirados para o GitHub."
  }
 },
 "report": {
  "head": "Ficheiros danificados no iPod",
  "sub": "{since, select, none {Quando corrige um ficheiro, sai desta lista após a próxima atualização da biblioteca do iPod.} other {Encontrados pelo iPod desde {since}. Quando corrige um ficheiro, sai desta lista após a próxima atualização da biblioteca do iPod.}}",
  "synced": "Sincronizada",
  "syncedSongs": "{n, plural, one {# música sincronizada} many {# músicas sincronizadas} other {# músicas sincronizadas}}",
  "how": "{how, select, before {parou antes de qualquer som} after {parou depois de começar a tocar} other {as tags não puderam ser lidas}}",
  "now": "{now, select, gone {apagado desde então} other {substituído desde então}}",
  "picture": "{p, select, folder {a imagem da pasta} other {a imagem dentro da música}}",
  "frozeFile": "Um ficheiro {format} de {size}",
  "songs": "{n, plural, one {# música} many {# músicas} other {# músicas}}",
  "songsNamed": "{n, plural, one {# música nomeada} many {# músicas nomeadas} other {# músicas nomeadas}}",
  "allOf": "{n, plural, =1 {a única música dela} one {todas as # músicas} many {todas as # músicas} other {todas as # músicas}}",
  "ofIts": "{n} de {total, plural, one {# música} many {# músicas} other {# músicas}} dela",
  "more": {
   "songs": "{n, plural, one {Mostrar mais # música} many {Mostrar mais # músicas} other {Mostrar mais # músicas}}",
   "files": "{n, plural, one {Mostrar mais # ficheiro} many {Mostrar mais # ficheiros} other {Mostrar mais # ficheiros}}",
   "albums": "{n, plural, one {Mostrar mais # álbum} many {Mostrar mais # álbuns} other {Mostrar mais # álbuns}}",
   "pictures": "{n, plural, one {Mostrar mais # imagem} many {Mostrar mais # imagens} other {Mostrar mais # imagens}}"
  },
  "named": {
   "plays": "{n, plural, one {O iPod só nomeia algumas músicas de cada vez, por isso mais # reprodução que falhou ficou sem nome.} many {O iPod só nomeia algumas músicas de cada vez, por isso mais # reproduções que falharam ficaram sem nome.} other {O iPod só nomeia algumas músicas de cada vez, por isso mais # reproduções que falharam ficaram sem nome.}}",
   "albums": "{total, plural, one {O iPod nomeou {n} de # álbum. Uma reconstrução corrige-o.} many {O iPod nomeou os {n} primeiros dos # álbuns. Uma reconstrução corrige todos.} other {O iPod nomeou os {n} primeiros dos # álbuns. Uma reconstrução corrige todos.}}",
   "some": "{total, plural, one {O iPod nomeou {n} de #. Só nomeia alguns de cada vez. Corrija estes e ejete o iPod. Depois da atualização da biblioteca, ligue-o novamente para ver os próximos.} many {O iPod nomeou {n} dos #. Só nomeia alguns de cada vez. Corrija estes e ejete o iPod. Depois da atualização da biblioteca, ligue-o novamente para ver os próximos.} other {O iPod nomeou {n} dos #. Só nomeia alguns de cada vez. Corrija estes e ejete o iPod. Depois da atualização da biblioteca, ligue-o novamente para ver os próximos.}}",
   "list": "{total, plural, one {A lista do iPod nomeia {n} de #. Depois de corrigir estes, a próxima atualização da biblioteca lista o resto.} many {A lista do iPod nomeia {n} dos #. Depois de corrigir estes, a próxima atualização da biblioteca lista o resto.} other {A lista do iPod nomeia {n} dos #. Depois de corrigir estes, a próxima atualização da biblioteca lista o resto.}}"
  },
  "groups": {
   "left_out": {
    "title": "Músicas fora da biblioteca",
    "text": "{n, plural, one {O iPod não consegue ler as tags dela, por isso não a mostra em Música. Ela foi copiada para o iPod sem sincronizar.} many {O iPod não consegue ler as tags delas, por isso não as mostra em Música. Elas foram copiadas para o iPod sem sincronizar.} other {O iPod não consegue ler as tags delas, por isso não as mostra em Música. Elas foram copiadas para o iPod sem sincronizar.}}",
    "advice": "Coloque uma cópia em bom estado no lugar ou apague o ficheiro. O iPod volta a lê-lo na próxima atualização da biblioteca."
   },
   "not_played": {
    "title": "Músicas que não tocaram",
    "text": "{n, plural, one {O iPod não conseguiu tocá-la por causa de um erro no ficheiro.} many {O iPod não conseguiu tocá-las por causa de erros nos ficheiros.} other {O iPod não conseguiu tocá-las por causa de erros nos ficheiros.}}",
    "advice": {
     "mac": "{has, select, synced {Reproduza a música na Música neste Mac. Se também não tocar lá, a própria música está danificada, por isso substitua-a na Música e sincronize. Se tocar, envie os registos do iPod.} sideloaded {Coloque uma cópia em bom estado no lugar ou apague o ficheiro.} other {Reproduza uma música sincronizada na Música neste Mac. Se também não tocar lá, a própria música está danificada, por isso substitua-a na Música e sincronize. Se tocar, envie os registos do iPod. Substitua um ficheiro adicionado manualmente por uma cópia em bom estado ou apague-o.}}",
     "windows": "{has, select, synced {Reproduza a música no iTunes neste PC. Se também não tocar lá, a própria música está danificada, por isso substitua-a no iTunes e sincronize. Se tocar, envie os registos do iPod.} sideloaded {Coloque uma cópia em bom estado no lugar ou apague o ficheiro.} other {Reproduza uma música sincronizada no iTunes neste PC. Se também não tocar lá, a própria música está danificada, por isso substitua-a no iTunes e sincronize. Se tocar, envie os registos do iPod. Substitua um ficheiro adicionado manualmente por uma cópia em bom estado ou apague-o.}}",
     "linux": "{has, select, synced {Reproduza a música na aplicação com que sincroniza. Se também não tocar lá, a própria música está danificada, por isso substitua-a lá e sincronize. Se tocar, envie os registos do iPod.} sideloaded {Coloque uma cópia em bom estado no lugar ou apague o ficheiro.} other {Reproduza uma música sincronizada na aplicação com que sincroniza. Se também não tocar lá, a própria música está danificada, por isso substitua-a lá e sincronize. Se tocar, envie os registos do iPod. Substitua um ficheiro adicionado manualmente por uma cópia em bom estado ou apague-o.}}"
    }
   },
   "froze": {
    "title": "Ficheiros em que o iPod bloqueou",
    "text": "{n, plural, one {O iPod bloqueou ou reiniciou enquanto lia as tags deste ficheiro. Agora deixa o ficheiro fora da biblioteca até que mude.} many {O iPod bloqueou ou reiniciou enquanto lia as tags destes ficheiros. Agora deixa-os fora da biblioteca até que mudem.} other {O iPod bloqueou ou reiniciou enquanto lia as tags destes ficheiros. Agora deixa-os fora da biblioteca até que mudem.}}",
    "advice": "Coloque uma cópia em bom estado no lugar ou apague o ficheiro."
   },
   "noise": {
    "title": "Álbuns com capas sincronizadas danificadas",
    "text": "{n, plural, one {Algumas das capas sincronizadas no iPod para este álbum estão danificadas. O iPod mostra outra cópia em bom estado de uma capa se a tiver, e nenhuma capa se não tiver.} many {Algumas das capas sincronizadas no iPod para estes álbuns estão danificadas. O iPod mostra outra cópia em bom estado de uma capa se a tiver, e nenhuma capa se não tiver.} other {Algumas das capas sincronizadas no iPod para estes álbuns estão danificadas. O iPod mostra outra cópia em bom estado de uma capa se a tiver, e nenhuma capa se não tiver.}}",
    "advice": "Escolha «Refazer capas sincronizadas» no iPod e sincronize. Essa sincronização copia todas as capas novamente e pode demorar algum tempo."
   },
   "cant_show": {
    "title": "Capas que o iPod não consegue mostrar",
    "text": "{n, plural, one {Esta música adicionada manualmente tem a imagem em PNG ou JPEG progressivo, e o iPod não mostra esses formatos.} many {Estas músicas adicionadas manualmente têm as imagens em PNG ou JPEG progressivo, e o iPod não mostra esses formatos.} other {Estas músicas adicionadas manualmente têm as imagens em PNG ou JPEG progressivo, e o iPod não mostra esses formatos.}}",
    "advice": "O RockWheel pode fazer cópias que o iPod consegue mostrar."
   },
   "pictures": {
    "title": "Imagens que o iPod não consegue ler",
    "text": "{n, plural, one {Esta imagem de uma música adicionada manualmente está danificada ou num formato que o iPod não lê.} many {Estas imagens de músicas adicionadas manualmente estão danificadas ou num formato que o iPod não lê.} other {Estas imagens de músicas adicionadas manualmente estão danificadas ou num formato que o iPod não lê.}}",
    "advice": "Abra a imagem num editor de imagens e guarde-a de novo como JPEG."
   }
  },
  "unplugged": "{n, plural, one {O iPod foi desligado uma vez sem ejetar depois de o computador ter escrito nele. Ejete-o antes de o desligar, porque um ficheiro que ainda está a ser escrito pode ficar danificado.} many {O iPod foi desligado # vezes sem ejetar depois de o computador ter escrito nele. Ejete-o antes de o desligar, porque um ficheiro que ainda está a ser escrito pode ficar danificado.} other {O iPod foi desligado # vezes sem ejetar depois de o computador ter escrito nele. Ejete-o antes de o desligar, porque um ficheiro que ainda está a ser escrito pode ficar danificado.}}",
  "limits": "Esta lista tem apenas o que o iPod notou. Um MP3 continua a tocar depois de uma parte danificada, e o iPod só encontra outras músicas danificadas quando as toca."
 },
 "lastfm": {
  "send": "Enviar as minhas reproduções para o Last.fm",
  "text": {
   "mac": "Quando liga um iPod com o RockWheel, as músicas que reproduziu vão para a sua conta Last.fm. Enquanto estiver ativado, o RockWheel mantém um ícone na barra de menus.",
   "windows": "Quando liga um iPod com o RockWheel, as músicas que reproduziu vão para a sua conta Last.fm. Enquanto estiver ativado, o RockWheel mantém um ícone na área de notificação."
  },
  "signingIn": "Permita o RockWheel na página do Last.fm no seu navegador e depois volte aqui.",
  "openPage": "Abrir a página novamente",
  "cancel": "Cancelar",
  "signInFailed": "Não foi possível iniciar sessão: {error}",
  "failed": "Não foi possível enviar: {error}",
  "loginFailed": "Não foi possível alterar o início ao iniciar sessão: {error}",
  "moveFirst": "Mova primeiro o RockWheel para a pasta Aplicações: o assistente do Last.fm inicia ao iniciar sessão a partir do sítio onde está o RockWheel.",
  "move": "Mover para Aplicações",
  "moveFailed": "Não foi possível mover o RockWheel: {error}",
  "moveDenied": "O macOS não deixou o RockWheel alterar a cópia na pasta Aplicações. Arraste o RockWheel para lá manualmente, ou permita-o em Definições do Sistema › Privacidade e segurança › Gestão de apps, e tente novamente.",
  "moveNotYours": "A cópia do RockWheel na pasta Aplicações pertence a outro utilizador ou ao macOS, por isso esta não a pode substituir. Arraste o RockWheel para lá manualmente: o Finder vai pedir a sua palavra-passe.",
  "logKept": "Não foi possível esvaziar o registo do iPod, por isso as suas reproduções serão verificadas de novo da próxima vez; nenhuma é enviada duas vezes.",
  "signedIn": "Sessão iniciada como {name}",
  "signOut": "Terminar sessão no Last.fm",
  "atLogin": "Iniciar ao iniciar sessão",
  "notify": "Avisar-me após cada envio",
  "notifyOff": "As notificações do RockWheel Last.fm estão desativadas nas Definições do Sistema",
  "notifyOffOld": "As notificações do RockWheel Last.fm estão desativadas nas Preferências do Sistema",
  "notifyOpen": "Abrir definições de notificações",
  "notifyOpenOld": "Abrir preferências de notificações",
  "stopped": "O envio está parado: nada é enviado até o iniciar aqui ou voltar a iniciar sessão.",
  "start": "Iniciar",
  "signInAgain": "Iniciar sessão novamente",
  "waitingPlays": "{n, plural, one {# reprodução aguarda o próximo envio.} many {# de reproduções aguardam o próximo envio.} other {# reproduções aguardam o próximo envio.}}",
  "tooOld": "{n, plural, one {# reprodução tinha mais de duas semanas, o que o Last.fm não aceita.} many {# de reproduções tinham mais de duas semanas, o que o Last.fm não aceita.} other {# reproduções tinham mais de duas semanas, o que o Last.fm não aceita.}}",
  "ahead": "{n, plural, one {# reprodução tem data mais de um dia à frente do relógio deste computador: o relógio do iPod estava provavelmente errado.} many {# de reproduções têm data mais de um dia à frente do relógio deste computador: o relógio do iPod estava provavelmente errado.} other {# reproduções têm data mais de um dia à frente do relógio deste computador: o relógio do iPod estava provavelmente errado.}}",
  "review": "Rever…",
  "aheadSheet": {
   "head": "Reproduções com data no futuro",
   "text": "O relógio deste computador indica {now} ({zone}). O iPod registou estas reproduções mais de um dia depois, por isso o Last.fm não as aceitaria: aguardam no registo do iPod.",
   "logged": "Registada",
   "song": "Música",
   "setAside": "Pô-las de parte",
   "keep": "Continuar a aguardar",
   "note": "As que forem postas de parte não são enviadas, e fica uma cópia neste computador. Depois, acerte o relógio do iPod.",
   "needsIpod": "Ligue o iPod para as pôr de parte."
  },
  "agent": {
   "waiting": "A aguardar um iPod",
   "sending": "A enviar reproduções para o Last.fm…",
   "sent": "{n, plural, one {Enviada # reprodução, {when}} many {Enviadas # de reproduções, {when}} other {Enviadas # reproduções, {when}}}",
   "nothing": "Nada de novo para enviar, {when}",
   "allSent": "Sem reproduções novas: já foi tudo enviado (verificado {when})",
   "when": "{day, select, today {hoje às {time}} yesterday {ontem às {time}} other {a {date} às {time}}}",
   "notSignedIn": "Inicie sessão no Last.fm no RockWheel",
   "signInAgain": "O Last.fm pede que inicie sessão novamente",
   "network": "Não foi possível contactar o Last.fm: nova tentativa mais tarde",
   "dailyLimit": "Atingido o limite diário do Last.fm: o resto vai amanhã",
   "noApi": "Esta versão não pode enviar para o Last.fm",
   "failed": "Não foi possível enviar: veja o RockWheel",
   "sendNow": "Enviar agora",
   "open": "Abrir o RockWheel…",
   "atLogin": "Iniciar ao iniciar sessão",
   "quit": "Sair",
   "notifySent": "{n, plural, one {Enviada # reprodução para o Last.fm} many {Enviadas # de reproduções para o Last.fm} other {Enviadas # reproduções para o Last.fm}}",
   "notifySignIn": "O Last.fm pede que inicie sessão novamente: abra o RockWheel",
   "notifyAllSent": "Sem reproduções novas: já foi tudo enviado para o Last.fm",
   "busy": "O RockWheel está ocupado com o iPod: tente novamente daqui a um minuto",
   "noIpod": "Não está ligado nenhum iPod com o RockWheel",
   "unreadable": "Não foi possível ler o registo do iPod: tente novamente daqui a pouco",
   "notAllowed": "O macOS não deixa o RockWheel Last.fm ler o iPod: permita em Definições do Sistema › Privacidade e segurança › Ficheiros e pastas › RockWheel Last.fm › Volumes amovíveis",
   "notAllowedOld": "O macOS não deixa o RockWheel Last.fm ler o iPod: permita em Preferências do Sistema › Segurança e privacidade › Privacidade › Ficheiros e pastas › RockWheel Last.fm › Volumes amovíveis"
  }
 },
 "listenbrainz": {
  "send": "Enviar as minhas reproduções para o ListenBrainz",
  "text": {
   "mac": "Quando liga um iPod com o RockWheel, as músicas que reproduziu vão para a sua conta ListenBrainz. Enquanto estiver ativado, o RockWheel mantém um ícone na barra de menus.",
   "windows": "Quando liga um iPod com o RockWheel, as músicas que reproduziu vão para a sua conta ListenBrainz. Enquanto estiver ativado, o RockWheel mantém um ícone na área de notificação.",
   "linux": "Envie as músicas que o seu iPod com RockWheel reproduziu para o ListenBrainz ou importe o histórico de audição."
  },
  "tokenLabel": "Token de utilizador",
  "tokenHelp": "Copie o seu User Token nas definições do ListenBrainz.",
  "openSettings": "Abrir definições do ListenBrainz",
  "showToken": "Mostrar",
  "hideToken": "Ocultar",
  "serverLabel": "URL do servidor (opcional)",
  "save": "Iniciar sessão",
  "saving": "A verificar…",
  "cancel": "Cancelar",
  "tokenRequired": "Introduza o seu token de utilizador do ListenBrainz.",
  "serverInvalid": "Introduza um URL a começar por https:// ou http://, ou deixe em branco.",
  "signInFailed": "Não foi possível iniciar sessão: {error}",
  "failed": "Não foi possível enviar: {error}",
  "signedIn": "Sessão iniciada como {name}",
  "signedInAt": "Sessão iniciada como {name} ({by})",
  "signOut": "Terminar sessão no ListenBrainz",
  "sendNow": "Enviar agora",
  "sending": "A enviar reproduções para o ListenBrainz…",
  "importButton": "Importar histórico para o iPod",
  "importing": "A importar reproduções…",
  "importingCount": "A importar reproduções… {n}",
  "imported": "{n} reproduções ({total} faixas) importadas para o iPod. Ejete-o para atualizar o histórico.",
  "importedEmpty": "Não foram encontradas reproduções desde 2000 nesta conta.",
  "importFailed": "Não foi possível importar o histórico: {error}",
  "needsIpod": "Ligue um iPod com RockWheel para enviar ou importar reproduções."
 },
 "appUpdate": {
  "available": "Saiu a aplicação RockWheel {version}",
  "button": "Atualizar",
  "downloading": "A descarregar a atualização… {pct}%",
  "installing": "A instalar a atualização…",
  "failed": "A atualização não foi instalada. O RockWheel ficou como estava.",
  "busy": "Termine o que está a decorrer e depois prima Atualizar.",
  "moveFirst": "Mova primeiro o RockWheel para a pasta Aplicações: de onde está agora, não se consegue atualizar."
 },
 "aboutText": {
  "title": "RockWheel",
  "version": "Versão da app {version}",
  "line": "{version} · {system}",
  "licence": "Software livre: pode partilhá-lo e alterá-lo nos termos da Licença Pública Geral GNU, versão 3 ou posterior. O código-fonte está sob a GPL versão 2 ou posterior; a app é construída com a biblioteca de janelas do Tauri, sob a Licença Apache 2.0, por isso a app no seu todo está sob a versão 3 ou posterior.",
  "network": "Ao abrir, pergunta ao GitHub qual é a versão mais recente do RockWheel e a versão mais nova desta aplicação. Só descarrega os ficheiros dessa versão, e uma nova versão da aplicação quando escolhe Atualizar. O próprio RockWheel não envia nada sobre si, este computador ou o seu iPod. Quando escolhe «Enviar registos», guarda os registos do iPod num zip em Transferências e abre um e-mail ou uma issue no GitHub com a sua nota, o modelo do iPod, as versões do RockWheel no iPod e desta aplicação, e o sistema operativo deste computador. O envio é feito por si. Com «Enviar as minhas reproduções para o Last.fm» ativado, as músicas reproduzidas no seu iPod vão para a sua conta Last.fm.",
  "close": "Fechar"
 },
 "system": {
  "prompt_check": "O RockWheel quer ler o disco do seu iPod para ver que firmware arranca.",
  "prompt_install": "O RockWheel quer verificar o disco do seu iPod e prepará-lo para arrancar o RockWheel.",
  "prompt_prepare": "O RockWheel quer preparar o disco do seu iPod para arrancar o RockWheel.",
  "prompt_convert": "O RockWheel quer apagar o disco do seu iPod, formatá-lo para Windows e prepará-lo para arrancar o RockWheel.",
  "prompt_admin_read": "O RockWheel quer ler diretamente o disco do seu iPod.",
  "prompt_admin_prepare": "O RockWheel quer preparar o disco do seu iPod para arrancar o RockWheel.",
  "prompt_admin_convert": "O RockWheel quer apagar o disco do seu iPod e formatá-lo para Windows.",
  "picker_title": "Escolha a pasta de uma versão do RockWheel, ou uma pasta de compilação com o rockbox.zip",
  "aside_title": "Mudar o nome da pasta .rockbox?",
  "aside_text": "A pasta .rockbox deste iPod não é do RockWheel. Vai passar a chamar-se .rockbox-old- seguido da data de hoje e fica no iPod. As respetivas definições e base de dados não passam para o RockWheel.",
  "aside_rename": "Mudar o nome e instalar",
  "aside_cancel": "Cancelar",
  "plist_apple_events": "O RockWheel lê as suas pastas de listas da Música, para as mostrar no seu iPod.",
  "plist_removable_volumes": "O RockWheel lê que versão do seu firmware está no seu iPod.",
  "menu_about": "Acerca do RockWheel",
  "menu_services": "Serviços",
  "menu_hide": "Ocultar RockWheel",
  "menu_hide_others": "Ocultar outras",
  "menu_show_all": "Mostrar tudo",
  "menu_quit": "Sair do RockWheel",
  "menu_file": "Ficheiro",
  "menu_close_window": "Fechar janela",
  "menu_edit": "Edição",
  "menu_undo": "Desfazer",
  "menu_redo": "Refazer",
  "menu_cut": "Cortar",
  "menu_copy": "Copiar",
  "menu_paste": "Colar",
  "menu_select_all": "Selecionar tudo",
  "menu_view": "Visualização",
  "menu_fullscreen": "Entrar em ecrã completo",
  "menu_window": "Janela",
  "menu_minimize": "Minimizar",
  "menu_zoom": "Zoom",
  "menu_help": "Ajuda",
  "menu_send_logs": "Enviar registos do iPod…",
  "prompt_remove": "O RockWheel quer remover o seu carregador de arranque do disco do seu iPod."
 },
 "eject": {
  "button": "Ejetar iPod",
  "label": "Ejetar o iPod",
  "ejecting": {
   "mac": "A ejetar…",
   "windows": "A remover em segurança…"
  },
  "head": {
   "mac": "O iPod foi ejetado",
   "windows": "O iPod foi removido em segurança"
  },
  "text": "Já pode desligá-lo. O RockWheel atualiza a biblioteca ao arrancar, enquanto a barra de progresso avança.",
  "textPlain": "Já pode desligá-lo.",
  "busy": {
   "mac": "{pid, select, none {{by} está a usar o iPod, por isso não foi ejetado. Feche-o, ou aguarde um momento, e tente novamente.} other {{by} (PID {pid}) está a usar o iPod, por isso não foi ejetado. Feche-o, ou aguarde um momento, e tente novamente.}}",
   "windows": "{pid, select, none {{by} está a usar o iPod, por isso não foi removido em segurança. Feche-o, ou aguarde um momento, e tente novamente.} other {{by} (PID {pid}) está a usar o iPod, por isso não foi removido em segurança. Feche-o, ou aguarde um momento, e tente novamente.}}"
  },
  "busyUnknown": {
   "mac": "Algo está a usar o iPod, por isso não foi ejetado. Feche qualquer janela aberta no iPod, aguarde um momento e tente novamente.",
   "windows": "Algo está a usar o iPod, por isso não foi removido em segurança. Feche qualquer janela aberta no iPod, aguarde um momento e tente novamente."
  },
  "failed": {
   "mac": "Não foi possível ejetar o iPod: {error}",
   "windows": "Não foi possível remover o iPod em segurança: {error}"
  }
 },
 "digitGroup": "1234 12 345",
 "modelClassic": "iPod classic",
 "classicMacText": {
  "windows": "O RockWheel precisa do formato do Windows (FAT32). Mudar para ele apaga tudo no iPod; quando o RockWheel estiver instalado, uma sincronização com o iTunes traz a sua música de volta.",
  "linux": "O RockWheel precisa do formato do Windows (FAT32). Mudar para ele apaga tudo no iPod; quando o RockWheel estiver instalado, uma sincronização com o Finder num Mac ou com o iTunes num PC traz a sua música de volta."
 },
 "misplacedHead": "O volume de música deste iPod não está onde o iPod classic precisa",
 "misplacedText": "O RockWheel só arranca a partir do sítio onde a Apple coloca o volume. Formatá-lo de novo aí apaga tudo no iPod.",
 "diskModeHead": "Arranque primeiro o iPod no modo de disco da Apple",
 "diskModeText": "Desligue o iPod (mantenha Play premido). Ligue-o e mantenha premidos de imediato o botão central e Play até aparecer o ecrã do modo de disco. Depois ligue-o ao computador.",
 "unfinishedHead": "A mudança do iPod para o formato do Windows não terminou",
 "unfinishedText": "O RockWheel pode fazê-la novamente; isso apaga o iPod. Não o formate no Windows.",
 "versionAsk": {
  "head": "O RockWheel não conseguiu ler que software da Apple tem este iPod",
  "text": "No iPod, abra Definições › Acerca. A linha Versão deve indicar {needs}.",
  "yes": "Indica {needs}"
 },
 "bootloaderReplace": "O carregador de arranque do RockWheel substitui o do Rockbox: arranca em silêncio, e Hold arranca o software da Apple.",
 "bootloaderReplaceLater": "O carregador de arranque do Rockbox, se o iPod o tiver, fica até escolher Reinstalar carregador de arranque… depois de os ficheiros serem copiados. O do RockWheel arranca em silêncio, e Hold arranca o software da Apple.",
 "reinstall": {
  "button": "Reinstalar carregador de arranque…"
 },
 "remove": {
  "button": "Remover RockWheel…",
  "head": "Remover o RockWheel deste iPod?",
  "text": {
   "mac": "O iPod voltará a arrancar o software da Apple. A sua música fica. A pasta do RockWheel também fica: apague-a no Finder se quiser.",
   "windows": "O iPod voltará a arrancar o software da Apple. A sua música fica. A pasta do RockWheel também fica: apague-a no Explorador de Ficheiros se quiser.",
   "linux": "O iPod voltará a arrancar o software da Apple. A sua música fica. A pasta do RockWheel também fica: apague-a no seu gestor de ficheiros se quiser."
  },
  "go": "Remover",
  "done": "O RockWheel foi removido",
  "doneText": "A partir de agora o iPod arranca o software da Apple. A sua música continua lá."
 },
 "dfu": {
  "head": "Coloque o iPod no modo de atualização",
  "why": "O carregador de arranque do RockWheel vai para a memória própria do iPod, ao lado do software da Apple.",
  "whyRemove": "O carregador de arranque do RockWheel sai da memória própria do iPod, e o software da Apple arranca como antes.",
  "steps": [
   "Mantenha o iPod ligado.",
   "Ative o interruptor Hold e desative-o.",
   "Mantenha premidos Menu e o botão central. Após cerca de 6 segundos o iPod reinicia.",
   "Continue a premir durante mais cerca de 8 segundos, até o ecrã ficar preto. Depois solte."
  ],
  "waiting": "À espera do iPod no modo de atualização…",
  "release": "Solte os botões.",
  "sending": "A enviar o carregador de arranque do RockWheel",
  "sendingRemove": "A retirar o carregador de arranque do RockWheel",
  "listen": "Vai ouvir um bip agudo e curto, depois dois bips, grave e agudo, e o iPod reinicia.",
  "restarting": "O iPod está a reiniciar",
  "done": "O carregador de arranque do RockWheel está instalado",
  "linuxAsk": "O sistema pede a sua palavra-passe uma vez, para que o RockWheel possa usar o modo de atualização do iPod até este computador reiniciar.",
  "refused": "O iPod não aceitou o carregador de arranque e arranca como antes. Ouviu um tom grave, ou dois?",
  "oneTone": "Um tom",
  "twoTones": "Dois tons",
  "refusedOne": "Nada foi alterado. Mantenha premidos Menu e o botão central até o iPod reiniciar e tente novamente.",
  "refusedTwo": "Não há espaço para ele na memória do iPod. Envie os registos; nada foi alterado.",
  "outcomes": {
   "taken_over": {
    "mac": "O seu Mac tomou conta do iPod primeiro. Um instante depois de um iPod entrar no modo de atualização, o macOS carrega nele a recuperação da Apple, e o RockWheel já não o consegue usar. Nada foi alterado. Mantenha premidos Menu e o botão central até o iPod reiniciar e tente novamente.",
    "windows": "O seu PC tomou conta do iPod primeiro. Um instante depois de um iPod entrar no modo de atualização, o Windows carrega nele a recuperação da Apple, e o RockWheel já não o consegue usar. Nada foi alterado. Mantenha premidos Menu e o botão central até o iPod reiniciar e tente novamente."
   },
   "not_sent": "O carregador de arranque não chegou ao iPod. Nada foi alterado. Mantenha premidos Menu e o botão central até o iPod reiniciar e tente novamente.",
   "damaged": "A memória de arranque do iPod pode estar danificada. Restaure-o no Finder ou no iTunes: isso apaga-o. A sua música volta com uma sincronização.",
   "no_return": "O iPod não voltou. Se o ecrã dele mostrar o RockWheel, o carregador de arranque está instalado: escolha Sincronizar nele, ou defina Definições › Ligações › USB como Sincronizar.",
   "no_device": "O iPod não apareceu no modo de atualização. Repita os passos.",
   "driver_missing": "O Windows não tem controlador para o modo de atualização do iPod. Instale o iTunes a partir do site da Apple e tente novamente.",
   "permission": "O RockWheel não teve autorização para usar o modo de atualização do iPod.",
   "several_devices": "Há mais do que um dispositivo no modo de atualização. Deixe ligado apenas este iPod e tente novamente.",
   "other_ipod": "Estava ligado outro iPod, por isso nada foi enviado. Deixe ligado apenas este iPod e tente novamente.",
   "wrong_image": "O carregador de arranque destes ficheiros não é um dos que este RockWheel envia. Nada foi alterado."
  }
 }
});
