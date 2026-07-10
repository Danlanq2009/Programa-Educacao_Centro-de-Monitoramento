# Programa Educação - Centro de Monitoramento de Dados
    == O que é o Aplicativo?
Sobre o Aplicativo:
O aplicativo de centro de monitoramento de dados é um projeto feito pelo programa educação com o objetivo de mostrar dados coletados
de estações meteorológicas de baixo custo feitas com arduinos UNO e sensores do próprio.

    == Desenvolvimento ==

Tecnologias Usadas:
    O centro de monitoramento é um aplicativo que foi feito com o framework Ionic, um framework simples de utilizar tendo em vista que ele tem
  variações baseadas em três frameworks diferentes, sendo: Angular, React e Vue. No caso deste aplicativo, está sendo utilizado o Ionic com base em Angular
  por questões preferênciais do desenvolvedor.

Front-end & Back-end:
  No front-end temos como tecnologias usadas o HTML e SCSS para contrução de telas, como se fosse a estruturação de telas de um site,
  mas tendo em vista que estamos usando para um aplicativo mobile.
  
  O back-end do app tem como principal linguagem usada o TypeScript (TS), que contém praticamente toda a lógica e funcionamento do aplicativo,
  mas também tendo algumas partes em JavaScript (JS), que por enquanto só está em algumas dependências padrões do próprio Ionic, sendo assim, 
  não usada na parte principal.

    == Como é o Aplicativo? ==

Primeiras Impressões:
O Aplicativo abre inicialmente com um tela inicial que contem uma lista de todas as estações registradas nele.
Quando alguma estação não está disponível ou não funcionando, na lista a estação aparece como "Off-Line" para indicar os problemas citados.

Estações:
Ao clicar em uma estação qualquer (que esteja ativa de preferência) teremos os seguintes dados a mostra (e seus respectivos sensores): 
  
  - Última Leitura (RTC) : Mostra a última data e horário em que foi lido os dados da Estação.
  - Temperatura (BMP280): Mostra a última temperatura (em C°) coletada pela Estação.
  - Pressão (BMP280): Mostra o último nivel de pressão (em hPa) coletado pela Estação.
  - Altitude (BMP280): Mostra o último nivel de altidude (em Metros) coletado pela Estação.
  - Umidade (HTU21DF): Mostra a última porcentagem (%) coletada pela Estação.

        == Objetivo do App ==
    
O centro de monitoramento tem como objetivo implementar a praticidade e simplicidade
no ato de monitorar dados meteorológicos, assim não dependendo de um lugar
em específico, como uma tela de computador de mesa, ou de um terminal nada prático, você apenas precisa do seu 
telefone celular para acessar os dados que deseja.

Mas também tendo como um dos principais objetivos, que é testar a capacidade de precisão e monitoramento
das estações feitas com o arduino UNO, que são estações de baixo-custo, que se tendo coletas de dados bem precisas,
pode combater com estações meteorológicas de alto-custo, assim podendo mostrar a todos a veracidade dos dados mesmo
não precisando de equipamentos mais caros doque os sensores e módulos usados em um arduino UNO.




  
