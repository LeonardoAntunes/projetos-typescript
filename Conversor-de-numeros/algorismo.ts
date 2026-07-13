export default class Algorismo {
    public numero: number;

    constructor(numero: number) {
        this.numero = numero;
    }

    public algorismoRomano(): string{
        switch(true) {
            case this.numero == 1:
                return "I";
            
            case this.numero == 2:
                return "II";

            case this.numero == 3:
                return "III";
                
            case this.numero == 4:
                return "IV";

            case this.numero == 5:
                return "V";

            case this.numero == 6:
                return "VI";

            case this.numero == 7:
                return "VII";
                
            case this.numero == 8:
                return "VIII";
                
            case this.numero == 9:
                return "IX";
                
            case this.numero == 10:
                return "X";
                
            default:
                return "Fora do intervalo"
        }
    }
}