# 📱 Finance — App de Controle Financeiro (React Native + Expo)

Aplicativo mobile desenvolvido para controle financeiro pessoal.  
Permite registrar ganhos, despesas, categorias, visualizar resumos mensais e gerenciar o perfil do usuário.  
O app se conecta a uma API própria via Axios e utiliza AsyncStorage para armazenamento local do token.

---

## 🚀 Funcionalidades

- Autenticação (login e registro)
- Salvar token com AsyncStorage
- Listar lançamentos (ganhos e despesas)
- Inserir lançamento
- Editar lançamento
- Excluir lançamento
- Resumo mensal automático
- Gerenciamento de categorias
- Tela de perfil com edição de dados
- Alteração de senha
- Uso de DateTimePicker para datas
- Campos com formatação automática de moeda
- UI moderna com modais e transições

---

## 📚 Tecnologias Utilizadas

- **Expo**
- **React Native**
- **React Navigation**
- **Axios**
- **AsyncStorage**
- **DateTimePicker**
- **react-native-currency-input**
- **react-native-modal**
- **Google Fonts (Poppins)**

---

## 🛠️ Instalação e Execução

### Instalar dependências
npm install

### Iniciar o aplicativo
npx expo start  

Abra no celular usando o aplicativo **Expo Go**.

---

## 📁 Estrutura do Projeto
```
/assets
/components
/constants
/context
/routes
/screens
/services

App.js
```
## 🔐 Armazenamento Local (AsyncStorage)

### Salvar usuário:
```
import AsyncStorage from "@react-native-async-storage/async-storage";

async function SaveUsuario(usuario) {
  try {
    await AsyncStorage.setItem("usuario-finance", JSON.stringify(usuario));
  } catch (error) {
    console.log("erro ao salvar no storage");
  }
}
```

### Carregar usuário:
```
async function LoadUsuario() {
  try {
    const storage = await AsyncStorage.getItem("usuario-finance");
    return storage ? JSON.parse(storage) : {};
  } catch (error) {
    console.log("erro ao ler dados no storage");
  }
}
```
## 🧭 Navegação

O app utiliza React Navigation com Stack Navigator, separando:

Autenticação (Login/Registro)

Área Logada (Home, Lançamentos, Categorias, Perfil)

## 📊 Resumo Mensal

### Endpoint consumido:
```
GET /lancamentos/resumo
```

### Retorna:

Total de ganhos

Total de despesas

Saldo do mês

Mês atual

## 🌐 Observação Importante

Para rodar no dispositivo físico, configure o IP da máquina:
```
http://192.168.x.x:3001

```
### Desenvolvido por Eduardo Abreu






