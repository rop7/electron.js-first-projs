# Ideias

Sanfona de categoria + apps pinados/fav

# Todo

OK - CLicar fora do popup > hide na tela
OK - Desfocar > da hide na tela
OK - Esc > da hide na tela
OK - Fazer com que a lista de apps renderize mais informações do app

FAZER - otimizar estilo de informacoes de app no componente  de item
FAZER - BOtão de abrir app / launch com clique em cima 

FAZER - Botão de esconder app
FAZER - Listagem por hiddens também (ou switch view)
FAZER - Extraído da property Hidden do arqFAZER - uivo .desktop no processamento de lista FAZER - computada

FAZER - Sessao lateral de atalhos de favapps (favoritos) - por enquanto sem modelos reais
FAZER - Prototipar estilo definitivo da interface grafica
FAZER - Criar esquema de dados do nosso appfinder/launcher
FAZER - usar rum arquivo .json centralizado em ~/.config/Settings.json pra todos os apps essenciais de sistema
FAZER - implementar leitor + crypper + decrypter para crud no arquivo

- Ordenadores básicos:
    
    OK - alphabeto (default)

    FAZER - sys-apps-first
    FAZER - user-apps-first
    FAZER - Listar apps por TIPO - (Desktop ou CLI)
    FAZER - Listar apps por tipo de INSTALAÇÃO do pacote (.deb, appimage, prepacked ou manual) 

>> Ordenador padrão alterável

Para adicionar as funcionalidades abaixo, 
    > ... precisamos de uma lib ou api nativa do electron que armazene configurações de usuário
    > !!! ...na pasta de dados do app (geralmente ~/.config/MyAppName)

*** O objetivo do toolset de aplicações que estou desenvolvendo em eletrcon são softwares básicos de Desktop Environment

    ...Logo, seria uma pratica melhor centralizar todos os dados de apps de sistema em um outro apliativo que armazene e gerencie essas configurações. 

    Vamos supor "myde-settings-editor" 
    ...igual o "xfce4-settings-manager" do XFCE4

    >>> Afim de protitipar a aplicação e deixar fucional, provisoriamente vamos usar
    um arquivo .json centralizado em ~/.config/Settings.json pra todos os apps essenciais de sistema
    ... como este :)

Botão de desinstalar app 
Abrir app por navegacao setas + "Enter Selecionado"

- Ordenadores avançados:

    Listar apps de categorias igauais seguidos um do outro

        Mecanismo de autodetecção e inserção de categoria - 
            -Novo filtro/lista On runtime (computed data)
            - Usa as infos/metadados do respectivo arquivo .desktop (arquivo de definir launcher de app GUI - Interface gráfica)
    
    Listar apps de subtecotiras iguais seuidos um do outro

        Mecanismo de audotedeção autodetecção de subcategoria - 
            -Novo filtro/lista On runtime (computed data)
            _ ....


DEPOIS - FN key > Toggle pop up/janela hide/show

    * Problema: as apis nativas do electron nao detectam teclas muito especifas como o FN
    a solução então é usar o @electron-rebuild para que, na hora de compilação
    ... o Electron.js internalize um pacote do Node.js sem que dependa de "peer-deps"


# Pretending implementations

1. Feature - setup mimetype + setup default app by using desktop-utils CLI to write on the .desktop files
2. 

# Changelog

# Notes

### Watchers for View reloading strategy

- dbus server approach

A service called rsp.dbus is available watching Setting.json file, routing the reload view signal to the belonging app

- app's own process aproach

The app must include on its own code the watcher/observer of their need in order to reload the view

* considering all apps are part of a specific desktop environment app set.

1. D-Bus Server Approach

In this approach, a centralized D-Bus service (rsp.dbus) monitors the Setting.json file for changes. 
When a change is detected, it emits a signal to the relevant applications, instructing them to reload their views.

Advantages:

Centralized Management: Only one service is responsible for monitoring the file, reducing redundant operations.
Separation of Concerns: Applications do not need to handle file watching themselves, keeping their code cleaner.

2. App’s Own Process Approach

In this approach, each application includes its own code to watch the Setting.json file and reload the view when a change is detected.

Advantages:

Decentralized Control: Each application independently manages its own state and reload logic.
No Additional Service Required: Applications are self-sufficient and do not depend on an external service.