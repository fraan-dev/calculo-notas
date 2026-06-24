function calcular(){
    let n1, n2, mf, situacao;

    n1 = parseFloat(document.getElementById('nota1').value);
    n2 = Number(document.getElementById('nota2').value)

    mf = (n1*2 + n2*3) / 5;

    if(mf >= 60){
        /*alert('Média Final: ' + mf + '\n' +
            'Situação: Aprovado'
        );*/
        document.getElementById('mf').value = mf;
        document.getElementById('situacao').value = 'Aprovado';
    }else{
        //alert(`Média Final: ${mf} \n Situação: Reprovado`);
        document.getElementById('mf').value = mf;
        document.getElementById('situacao').value = 'Reprovado';
    }
}
