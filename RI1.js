const jeanGrey = {
    nome: "Jean Grey",
    codinome: "Fênix",
    armaPrincipal: "Telepatia",
    armaSecundaria: "Telecinese",
    velocidade: 70,
    forca: 60,
    resistencia: 75,
    inteligencia: 85,
    descricao: function () {
        return "Nome do personagem: " + this.nome + "\n"
            + "Codinome do personagem: " + this.codinome + "\n"
            + "Arma principal: " + this.armaPrincipal + "\n"
            + "Arma secundaria: " + this.armaSecundaria + "\n"
            + "Nível de força: " + this.forca + "\n"
            + "Nível de velocidade: " + this.velocidade + "\n"
            + "Nível de resistência: " + this.resistencia + "\n"
            + "Nível de inteligência: " + this.inteligencia
    }
}

const magneto = {
    nome: "Erik Lehnsherr",
    codinome: "Magneto",
    armaPrincipal: "Controle de metal",
    armaSecundaria: "Campo magnético",
    velocidade: 65,
    forca: 80,
    resistencia: 85,
    inteligencia: 90,
    descricao: function () {
        return "Nome do personagem: " + this.nome + "\n"
            + "Codinome do personagem: " + this.codinome + "\n"
            + "Arma principal: " + this.armaPrincipal + "\n"
            + "Arma secundaria: " + this.armaSecundaria + "\n"
            + "Nível de força: " + this.forca + "\n"
            + "Nível de velocidade: " + this.velocidade + "\n"
            + "Nível de resistência: " + this.resistencia + "\n"
            + "Nível de inteligência: " + this.inteligencia
    }
}

const homemDeGelo = {
    nome: "Robert Drake",
    codinome: "Homem de Gelo",
    armaPrincipal: "Criação de gelo",
    armaSecundaria: "Escorregador de gelo",
    velocidade: 75,
    forca: 55,
    resistencia: 70,
    inteligencia: 65,
    descricao: function () {
        return "Nome do personagem: " + this.nome + "\n"
            + "Codinome do personagem: " + this.codinome + "\n"
            + "Arma principal: " + this.armaPrincipal + "\n"
            + "Arma secundaria: " + this.armaSecundaria + "\n"
            + "Nível de força: " + this.forca + "\n"
            + "Nível de velocidade: " + this.velocidade + "\n"
            + "Nível de resistência: " + this.resistencia + "\n"
            + "Nível de inteligência: " + this.inteligencia
    }
}

const legiao = {
    nome: "David Haller",
    codinome: "Legião",
    armaPrincipal: "Personalidades múltiplas",
    armaSecundaria: "Poderes psíquicos diversos",
    velocidade: 60,
    forca: 70,
    resistencia: 80,
    inteligencia: 75,
    descricao: function () {
        return "Nome do personagem: " + this.nome + "\n"
            + "Codinome do personagem: " + this.codinome + "\n"
            + "Arma principal: " + this.armaPrincipal + "\n"
            + "Arma secundaria: " + this.armaSecundaria + "\n"
            + "Nível de força: " + this.forca + "\n"
            + "Nível de velocidade: " + this.velocidade + "\n"
            + "Nível de resistência: " + this.resistencia + "\n"
            + "Nível de inteligência: " + this.inteligencia
    }
}

const vulcano = {
    nome: "Gabriel Summers",
    codinome: "Vulcano",
    armaPrincipal: "Manipulação de energia",
    armaSecundaria: "Voo",
    velocidade: 95,
    forca: 95,
    resistencia: 95,
    inteligencia: 95,
    descricao: function () {
        return "Nome do personagem: " + this.nome + "\n"
            + "Codinome do personagem: " + this.codinome + "\n"
            + "Arma principal: " + this.armaPrincipal + "\n"
            + "Arma secundaria: " + this.armaSecundaria + "\n"
            + "Nível de força: " + this.forca + "\n"
            + "Nível de velocidade: " + this.velocidade + "\n"
            + "Nível de resistência: " + this.resistencia + "\n"
            + "Nível de inteligência: " + this.inteligencia
    }
}

const personagens = [jeanGrey, magneto, homemDeGelo, legiao, vulcano]

for (let i = 0; i < personagens.length; i++) {
    for (let j = i + 1; j < personagens.length; j++) {
        const p1 = personagens[i]
        const p2 = personagens[j]

        console.log("=====================================")
        console.log("Comparando " + p1.codinome + " com " + p2.codinome)
        console.log("-------------------------------------")
        console.log(p1.descricao())
        console.log("-------------------------------------")
        console.log(p2.descricao())
        console.log("-------------------------------------")

        if (p1.forca > p2.forca) {
            console.log(p1.codinome + " vence em força")
            if (p1.codinome === "Vulcano") {
                console.log("Vulcano é o meu personagem favorito")
            }
        } else if (p2.forca > p1.forca) {
            console.log(p2.codinome + " vence em força")
            if (p2.codinome === "Vulcano") {
                console.log("Vulcano é o meu personagem favorito")
            }
        } else {
            console.log("Empate em força")
        }

        if (p1.velocidade > p2.velocidade) {
            console.log(p1.codinome + " vence em velocidade")
            if (p1.codinome === "Vulcano") {
                console.log("Vulcano é o meu personagem favorito")
            }
        } else if (p2.velocidade > p1.velocidade) {
            console.log(p2.codinome + " vence em velocidade")
            if (p2.codinome === "Vulcano") {
                console.log("Vulcano é o meu personagem favorito")
            }
        } else {
            console.log("Empate em velocidade")
        }

        if (p1.resistencia > p2.resistencia) {
            console.log(p1.codinome + " vence em resistência")
            if (p1.codinome === "Vulcano") {
                console.log("Vulcano é o meu personagem favorito")
            }
        } else if (p2.resistencia > p1.resistencia) {
            console.log(p2.codinome + " vence em resistência")
            if (p2.codinome === "Vulcano") {
                console.log("Vulcano é o meu personagem favorito")
            }
        } else {
            console.log("Empate em resistência")
        }

        if (p1.inteligencia > p2.inteligencia) {
            console.log(p1.codinome + " vence em inteligência")
            if (p1.codinome === "Vulcano") {
                console.log("Vulcano é o meu personagem favorito")
            }
        } else if (p2.inteligencia > p1.inteligencia) {
            console.log(p2.codinome + " vence em inteligência")
            if (p2.codinome === "Vulcano") {
                console.log("Vulcano é o meu personagem favorito")
            }
        } else {
            console.log("Empate em inteligência")
        }

        console.log(" ")
    }
}
