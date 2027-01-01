EXTERNAL getGameDay()
EXTERNAL getLessonTitle()

{ getGameDay() <= 1:
    -> first_day
- else:
    -> fallback    
}

== first_day ==
#character:jailer
Por Deus... eu não posso acreditar. Olhe o seu rosto... como podem ter deixado alguém como vocé entrar no nosso país.
#character:player
Quem é você?
#character:jailer
Por força da lei da nossa justa e benevolente Pátria..., eu ainda tenho que me comunicar com você sem usar o meu próprio idioma.
#character:jailer
Meu nome é Marlene Weiss. Eu sou a carcereira responsável pela sua cela.
#character:jailer
Josef G., vocé foi preso pela Lei da Lingua nativa e a cela 22324 vai ser sua nova e, se depender de mim, sua última morada.
#character:jailer
Por força da lei vocé ainda terá mais uma chance de provar que sabe o nosso idioma.
#character:jailer
Lhe informo que o conteúdo do teste será "{getLessonTitle()}" e ocorrerá em 12 horas a partir deste anúncio.
#character:jailer
Se for bem sucedido e demonstrar que consegue se comunicar no nosso idioma, libertaremos você. Caso não, continuará aqui...
#character:jailer
Mas caso ache que vai ser alimentado aqui com o dinheiro dos nossos impostos...
#character:jailer
...você está muito enganado. Eu somente lhe darei comida se por algum milagre acertar o suficiente no teste diário.
#character:player
Eu te imploro, eu sei que eu tenho o direito de retornar para o meu país. Me mande de volta. Eu imploro, por favor!
#character:jailer
Rato... vocês são somente ratos. Vocé realmente acha que eu não sei. Se eu deixar você ir, você retornará... e vai trazer mais e mais ratos como você.
#character:jailer
Eu não vou deixar. Daqui vocé não sairá. Que morra como exemplo para que outros ratos não sigam o seu rastro.
#character:player
Mas... me dê livros, me dê algum meio de aprender.
#character:jailer
Existem montanhas de livros na nossa biblioteca. E eu vou ter o prazer de nunca deixar que eles cheguem a você... Rato, a única coisa que me motiva a estar aqui é saber que eu vou ver você morrendo lentamente de fome.
#character:jailer
Hora de apagar as luzes. Durma.
-> END

== fallback ==
#character:jailer
Eu não suporto mais saber que você ainda está vivo.
#character:jailer
Por que você não simplesmente morre.
#character:jailer
Por força da lei eu preciso anunciar o conteúdo do teste para você se preparar.
#character:jailer
O teste será {getLessonTitle()} e ocorrerá na primeira hora da manhã.
#character:jailer
Hora de apagar as luzes. Vá dormir seu rato imundo.
-> END