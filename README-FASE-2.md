# Cérebro — Fase 2

## Conteúdo

Esta entrega parte do ZIP original `Cérebro completo.zip`. O HTML original, a gramática e os 26 arquivos do dicionário foram preservados. O código JavaScript original foi extraído para `js/cerebro-legado.js` sem remover funcionalidades.

## Correção do carregamento

O carregador agora só registra uma letra como carregada depois de receber uma resposta HTTP válida, interpretar JSON válido e incorporar os verbetes. Falhas não deixam estado falso e podem ser tentadas novamente. Requisições simultâneas para a mesma letra compartilham a mesma promessa.

## Testes

Execute com Node.js 18 ou superior:

```sh
npm test
```

Os testes verificam a contagem de 75.965 verbetes, integridade dos JSON, recursos gramaticais e filosóficos e comportamento do carregador.
