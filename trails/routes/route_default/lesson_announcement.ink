EXTERNAL getGameDay()
EXTERNAL getLessonTitle()

{ getGameDay() <= 1:
    -> first_day
- else:
    -> fallback    
}

== first_day ==
#character:jailer
Por Deus... não posso acreditar. Olhe para o seu rosto... Como puderam deixar alguém como você entrar no nosso país?
#character:player
Quem é você?
#character:jailer
Por força da lei da nossa justa e benevolente Pátria... ainda tenho que me comunicar com você sem usar o meu próprio idioma.
#character:jailer
Meu nome é Marlene Weiss. Sou a carcereira responsável pela sua cela.
#character:jailer
Josef G., você foi preso pela Lei da Língua Nativa, e a cela 22324 será sua nova e, se depender de mim, sua última morada.
#character:jailer
Por força da lei, você ainda terá mais uma chance de provar que sabe falar o nosso idioma.
#character:jailer
Informo-lhe que o conteúdo do teste será [[target\|{getLessonTitle()}]] e que ele ocorrerá em 12 horas, a contar deste anúncio.
#character:jailer
Se for bem-sucedido e demonstrar que consegue se comunicar no nosso idioma, libertaremos você. Caso contrário, continuará aqui...
#character:jailer
Mas, caso ache que será alimentado aqui com o dinheiro dos nossos impostos...
#character:jailer
...você está muito enganado. Só lhe darei comida se, por algum milagre, acertar o suficiente no teste diário.
#character:player
Eu te imploro! Sei que tenho o direito de retornar ao meu país. Me mande de volta. Eu imploro, por favor!
#character:jailer
Rato... vocês não passam de ratos. Você realmente acha que eu não sei? Se eu deixar você ir, você retornará... e trará mais e mais ratos como você.
#character:jailer
Não vou permitir isso. Daqui você não sairá. Que sua morte sirva de exemplo para que outros ratos não sigam o seu rastro.
#character:player
Mas... me dê livros, me dê algum meio de aprender.
#character:jailer
Existem montanhas de livros na nossa biblioteca. E terei o prazer de jamais permitir que cheguem às suas mãos... Rato, a única coisa que me motiva a estar aqui é saber que verei você morrer lentamente de fome.
#character:jailer
Hora de apagar as luzes. Durma.
-> END

== fallback ==
#character:jailer
Não suporto mais saber que você ainda está vivo.
#character:jailer
Por que você simplesmente não morre?
#character:jailer
Por força da lei, preciso anunciar o conteúdo do teste para que você possa se preparar.
#character:jailer
O conteúdo do teste será "{getLessonTitle()}" e ele ocorrerá logo na primeira hora da manhã.
#character:jailer
Hora de apagar as luzes. Vá dormir, seu rato imundo.
-> END