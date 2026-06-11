# ============================================================
# Lista de Exercícios: Tratamento de Erros e Exceções
# Aluna: Luara Hermoso
# ============================================================

# ============================================================
# Exercício 1: Validação de Entrada Numérica
# Objetivo: Evitar que o programa pare caso o usuário digite
# um texto em vez de um número.
# ============================================================

print("=" * 50)
print("Exercício 1: Validação de Entrada Numérica")
print("=" * 50)

try:
    idade = int(input("Digite sua idade: "))
    print(f"Sua idade é: {idade}")
except ValueError:
    print("Erro: Por favor, digite um número inteiro válido.")


# ============================================================
# Exercício 2: Divisão Segura de Lucros
# Objetivo: Tratar divisões impossíveis matematicamente.
# ============================================================

print("\n" + "=" * 50)
print("Exercício 2: Divisão Segura de Lucros")
print("=" * 50)

try:
    faturamento_total = float(input("Digite o faturamento total: "))
    quantidade_socios = int(input("Digite a quantidade de sócios: "))
    lucro_por_socio = faturamento_total / quantidade_socios
    print(f"Cada sócio receberá: R$ {lucro_por_socio:.2f}")
except ZeroDivisionError:
    print("Erro: Não é possível dividir lucros com zero pessoas.")
except ValueError:
    print("Erro: Por favor, digite valores numéricos válidos.")


# ============================================================
# Exercício 3: Investigando o Erro (Metadados)
# Objetivo: Aprender a capturar e exibir a mensagem técnica
# original do Python.
# ============================================================

print("\n" + "=" * 50)
print("Exercício 3: Investigando o Erro (Metadados)")
print("=" * 50)

produtos = ["Notebook", "Mouse", "Teclado"]
print(f"Produtos disponíveis: {produtos}")

try:
    indice = int(input("Digite o índice do produto (0, 1 ou 2): "))
    print(f"Produto selecionado: {produtos[indice]}")
except IndexError as erro:
    print(f"Erro personalizado: O índice informado não existe na lista.")
    print(f"Erro técnico (log): {erro}")
except ValueError:
    print("Erro: Por favor, digite um número inteiro válido.")


# ============================================================
# Exercício 4: O Bloco de Sucesso (else)
# Objetivo: Isolar a lógica que só deve acontecer se tudo
# der certo.
# ============================================================

print("\n" + "=" * 50)
print("Exercício 4: O Bloco de Sucesso (else)")
print("=" * 50)

try:
    arquivo = open("config.txt", "r")
except FileNotFoundError:
    print("Erro: O arquivo 'config.txt' não foi encontrado.")
else:
    conteudo = arquivo.read()
    print("Arquivo lido com sucesso!")
    print(f"Conteúdo do arquivo:\n{conteudo}")
    arquivo.close()


# ============================================================
# Exercício 5: Garantia de Encerramento (finally)
# Objetivo: Simular o fechamento de uma conexão de banco
# de dados.
# ============================================================

print("\n" + "=" * 50)
print("Exercício 5: Garantia de Encerramento (finally)")
print("=" * 50)

print("Conectando ao banco de dados...")

try:
    resultado = "texto" + 10  # Força um TypeError
except TypeError as erro:
    print(f"Erro detectado: {erro}")
finally:
    print("Conexão encerrada com segurança.")


# ============================================================
# Exercício 6: Validação de Regra de Negócio (raise)
# Objetivo: Forçar um erro quando uma regra do sistema
# é violada.
# ============================================================

print("\n" + "=" * 50)
print("Exercício 6: Validação de Regra de Negócio (raise)")
print("=" * 50)


def verificar_senha(senha):
    if len(senha) < 6:
        raise ValueError("Senha muito curta!")
    return True


try:
    senha = input("Digite uma senha (mínimo 6 caracteres): ")
    verificar_senha(senha)
    print("Senha válida!")
except ValueError as erro:
    print(f"Erro: {erro}")


# ============================================================
# Exercício 7: Hierarquia de Exceções (Zona Segura)
# Objetivo: Entender a diferença entre capturar um erro
# específico e um genérico.
# ============================================================

print("\n" + "=" * 50)
print("Exercício 7: Hierarquia de Exceções (Zona Segura)")
print("=" * 50)

try:
    resultado = "texto" + 10  # Causa um TypeError
except ValueError:
    # Este bloco NÃO captura o erro, pois o erro é TypeError, não ValueError.
    print("Erro capturado pelo ValueError.")
except Exception as e:
    # Este bloco captura o erro, pois Exception é a classe base de TypeError.
    # O TypeError não é um ValueError, então o primeiro except não o "pega".
    # Porém, TypeError herda de Exception, então o segundo except o captura.
    print(f"Erro capturado pelo Exception: {e}")


# ============================================================
# Exercício 8: Exceção Personalizada (Payload)
# Objetivo: Criar um erro semântico para um sistema de
# e-commerce.
# ============================================================

print("\n" + "=" * 50)
print("Exercício 8: Exceção Personalizada (Payload)")
print("=" * 50)


class ProdutoEsgotadoError(Exception):
    pass


def realizar_venda(estoque):
    if estoque == 0:
        raise ProdutoEsgotadoError("O produto está esgotado! Não é possível realizar a venda.")
    print(f"Venda realizada com sucesso! Estoque restante: {estoque - 1}")


try:
    estoque = int(input("Digite a quantidade em estoque: "))
    realizar_venda(estoque)
except ProdutoEsgotadoError as erro:
    print(f"⚠ Alerta ao vendedor: {erro}")
except ValueError:
    print("Erro: Por favor, digite um número inteiro válido.")


# ============================================================
# Exercício 9: Matriz de Decisão (Agrupamento)
# Objetivo: Praticar a sintaxe de tuplas em exceções.
# ============================================================

print("\n" + "=" * 50)
print("Exercício 9: Matriz de Decisão (Agrupamento)")
print("=" * 50)

dados = {"nome": "Notebook", "preco": 3500.00}

try:
    numero = int(input("Digite um número: "))
    valor = dados["chave_inexistente"]
except (ValueError, KeyError):
    print("Erro nos dados de processamento.")


# ============================================================
# Exercício 10: Projeto Final - O Simulador Bancário Resiliente
# Objetivo: Sintetizar todos os conceitos em um fluxo real
# de aplicação.
# ============================================================

print("\n" + "=" * 50)
print("Exercício 10: Projeto Final - Simulador Bancário Resiliente")
print("=" * 50)


class SaldoInsuficienteError(Exception):
    pass


class ValorNegativoError(Exception):
    pass


def sacar(valor):
    saldo_fixo = 1000

    if valor < 0:
        raise ValorNegativoError("O valor do saque não pode ser negativo.")
    if valor > saldo_fixo:
        raise SaldoInsuficienteError(
            f"Saldo insuficiente. Saldo atual: R$ {saldo_fixo:.2f}"
        )

    novo_saldo = saldo_fixo - valor
    return novo_saldo


try:
    valor_saque = float(input("Digite o valor do saque: R$ "))
    novo_saldo = sacar(valor_saque)
except ValorNegativoError as erro:
    print(f"Erro: {erro}")
except SaldoInsuficienteError as erro:
    print(f"Erro: {erro}")
except ValueError:
    print("Erro: Por favor, digite um valor numérico válido.")
else:
    print(f"Saque realizado com sucesso! Novo saldo: R$ {novo_saldo:.2f}")
finally:
    print("Obrigado por usar nosso banco!")
