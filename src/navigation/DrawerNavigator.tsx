import { Ionicons } from '@expo/vector-icons';
import { createDrawerNavigator } from '@react-navigation/drawer';
import React from 'react';
import CustomDrawerContent from '../components/CustomDrawerContent';
import HomeScreen from '../screens/HomeScreen';
import LoginScreen from '../screens/LoginScreen';
import SalasScreen, { Sala } from '../screens/SalasScreen';
import CreateSalaScreen from '../screens/CreateSalaScreen';
import EditSalaScreen from '../screens/EditSalaScreen';
import TemasScreen, { Tema } from '../screens/TemasScreen';
import CreateTemaScreen from '../screens/CreateTemaScreen';
import EditTemaScreen from '../screens/EditTemaScreen';
import ClientesScreen, { Cliente } from '../screens/ClientesScreen';
import CreateClienteScreen from '../screens/CreateClienteScreen';
import EditClienteScreen from '../screens/EditClienteScreen';
import JogosScreen, { Jogo } from '../screens/JogosScreen';
import CreateJogoScreen from '../screens/CreateJogoScreen';
import EditJogoScreen from '../screens/EditJogoScreen';
import HorariosScreen, { Horario } from '../screens/HorariosScreen';
import CreateHorarioScreen from '../screens/CreateHorarioScreen';
import EditHorarioScreen from '../screens/EditHorarioScreen';
import FuncionariosScreen, { Funcionario } from '../screens/FuncionariosScreen';
import CreateFuncionarioScreen from '../screens/CreateFuncionarioScreen';
import EditFuncionarioScreen from '../screens/EditFuncionarioScreen';
import ParticipantesScreen, { Participante } from '../screens/ParticipantesScreen';
import CreateParticipanteScreen from '../screens/CreateParticipanteScreen';
import EditParticipanteScreen from '../screens/EditParticipanteScreen';
import GruposScreen, { Grupo } from '../screens/GruposScreen';
import CreateGrupoScreen from '../screens/CreateGrupoScreen';
import EditGrupoScreen from '../screens/EditGrupoScreen';
import AgendamentosScreen, { Agendamento } from '../screens/AgendamentosScreen';
import CreateAgendamentoScreen from '../screens/CreateAgendamentoScreen';
import EditAgendamentoScreen from '../screens/EditAgendamentoScreen';
import PagamentosScreen, { Pagamento } from '../screens/PagamentosScreen';
import CreatePagamentoScreen from '../screens/CreatePagamentoScreen';
import EditPagamentoScreen from '../screens/EditPagamentoScreen';
import SessoesScreen, { Sessao } from '../screens/SessoesScreen';
import CreateSessaoScreen from '../screens/CreateSessaoScreen';
import EditSessaoScreen from '../screens/EditSessaoScreen';
import AvaliacoesScreen, { Avaliacao } from '../screens/AvaliacoesScreen';
import CreateAvaliacaoScreen from '../screens/CreateAvaliacaoScreen';
import EditAvaliacaoScreen from '../screens/EditAvaliacaoScreen';

export type DrawerParamList = {
  Login: undefined;
  Home: undefined;
  Salas: undefined;
  CreateSala: undefined;
  EditSala: { sala: Sala };
  Temas: undefined;
  CreateTema: undefined;
  EditTema: { tema: Tema };
  Clientes: undefined;
  CreateCliente: undefined;
  EditCliente: { cliente: Cliente };
  Jogos: undefined;
  CreateJogo: undefined;
  EditJogo: { jogo: Jogo };
  Horarios: undefined;
  CreateHorario: undefined;
  EditHorario: { horario: Horario };
  Funcionarios: undefined;
  CreateFuncionario: undefined;
  EditFuncionario: { funcionario: Funcionario };
  Participantes: undefined;
  CreateParticipante: undefined;
  EditParticipante: { participante: Participante };
  Grupos: undefined;
  CreateGrupo: undefined;
  EditGrupo: { grupo: Grupo };
  Agendamentos: undefined;
  CreateAgendamento: undefined;
  EditAgendamento: { agendamento: Agendamento };
  Pagamentos: undefined;
  CreatePagamento: undefined;
  EditPagamento: { pagamento: Pagamento };
  Sessoes: undefined;
  CreateSessao: undefined;
  EditSessao: { sessao: Sessao };
  Avaliacoes: undefined;
  CreateAvaliacao: undefined;
  EditAvaliacao: { avaliacao: Avaliacao };
};

const Drawer = createDrawerNavigator<DrawerParamList>();

const DrawerNavigator = () => {
  return (
    <Drawer.Navigator
      initialRouteName="Login"
      drawerContent={(props) => <CustomDrawerContent {...props} />}
      screenOptions={{
        drawerActiveTintColor: '#0E1426',
        drawerLabelStyle: { marginLeft: 0, fontSize: 16 },
        drawerStyle: { backgroundColor: '#fff', width: 250 },
        headerStyle: { backgroundColor: '#0E1426' },
        headerTintColor: '#fff',
      }}
    >
      <Drawer.Screen
        name="Login"
        component={LoginScreen}
        options={{
          drawerIcon: ({ color, size }) => <Ionicons name="log-in-outline" size={size} color={color} />,
          title: 'Login',
        }}
      />
      <Drawer.Screen
        name="Home"
        component={HomeScreen}
        options={{
          drawerIcon: ({ color, size }) => <Ionicons name="home-outline" size={size} color={color}  />,
          title: 'Início',
        }}
      />
      <Drawer.Screen
        name="Salas"
        component={SalasScreen}
        options={{
          drawerIcon: ({ color, size }) => <Ionicons name="key-outline" size={size} color={color} />,
          title: 'Salas',
        }}
      />
      <Drawer.Screen
        name="CreateSala"
        component={CreateSalaScreen}
        options={{ drawerItemStyle: { display: 'none' }, title: 'Nova sala' }}
      />
      <Drawer.Screen
        name="EditSala"
        component={EditSalaScreen}
        options={{ drawerItemStyle: { display: 'none' }, title: 'Editar sala' }}
      />
      <Drawer.Screen
        name="Temas"
        component={TemasScreen}
        options={{
          drawerIcon: ({ color, size }) => <Ionicons name="color-palette-outline" size={size} color={color} />,
          title: 'Temas',
        }}
      />
      <Drawer.Screen
        name="CreateTema"
        component={CreateTemaScreen}
        options={{ drawerItemStyle: { display: 'none' }, title: 'Novo tema' }}
      />
      <Drawer.Screen
        name="EditTema"
        component={EditTemaScreen}
        options={{ drawerItemStyle: { display: 'none' }, title: 'Editar tema' }}
      />
      <Drawer.Screen
        name="Clientes"
        component={ClientesScreen}
        options={{
          drawerIcon: ({ color, size }) => <Ionicons name="people-outline" size={size} color={color} />,
          title: 'Clientes',
        }}
      />
      <Drawer.Screen
        name="CreateCliente"
        component={CreateClienteScreen}
        options={{ drawerItemStyle: { display: 'none' }, title: 'Novo cliente' }}
      />
      <Drawer.Screen
        name="EditCliente"
        component={EditClienteScreen}
        options={{ drawerItemStyle: { display: 'none' }, title: 'Editar cliente' }}
      />
      <Drawer.Screen
        name="Jogos"
        component={JogosScreen}
        options={{
          drawerIcon: ({ color, size }) => <Ionicons name="game-controller-outline" size={size} color={color} />,
          title: 'Jogos',
        }}
      />
      <Drawer.Screen
        name="CreateJogo"
        component={CreateJogoScreen}
        options={{ drawerItemStyle: { display: 'none' }, title: 'Novo jogo' }}
      />
      <Drawer.Screen
        name="EditJogo"
        component={EditJogoScreen}
        options={{ drawerItemStyle: { display: 'none' }, title: 'Editar jogo' }}
      />
      <Drawer.Screen
        name="Horarios"
        component={HorariosScreen}
        options={{
          drawerIcon: ({ color, size }) => <Ionicons name="time-outline" size={size} color={color} />,
          title: 'Horários',
        }}
      />
      <Drawer.Screen
        name="CreateHorario"
        component={CreateHorarioScreen}
        options={{ drawerItemStyle: { display: 'none' }, title: 'Novo horário' }}
      />
      <Drawer.Screen
        name="EditHorario"
        component={EditHorarioScreen}
        options={{ drawerItemStyle: { display: 'none' }, title: 'Editar horário' }}
      />
      <Drawer.Screen
        name="Funcionarios"
        component={FuncionariosScreen}
        options={{
          drawerIcon: ({ color, size }) => <Ionicons name="briefcase-outline" size={size} color={color} />,
          title: 'Funcionários',
        }}
      />
      <Drawer.Screen
        name="CreateFuncionario"
        component={CreateFuncionarioScreen}
        options={{ drawerItemStyle: { display: 'none' }, title: 'Novo funcionário' }}
      />
      <Drawer.Screen
        name="EditFuncionario"
        component={EditFuncionarioScreen}
        options={{ drawerItemStyle: { display: 'none' }, title: 'Editar funcionário' }}
      />
      <Drawer.Screen
        name="Participantes"
        component={ParticipantesScreen}
        options={{
          drawerIcon: ({ color, size }) => <Ionicons name="person-outline" size={size} color={color} />,
          title: 'Participantes',
        }}
      />
      <Drawer.Screen
        name="CreateParticipante"
        component={CreateParticipanteScreen}
        options={{ drawerItemStyle: { display: 'none' }, title: 'Novo participante' }}
      />
      <Drawer.Screen
        name="EditParticipante"
        component={EditParticipanteScreen}
        options={{ drawerItemStyle: { display: 'none' }, title: 'Editar participante' }}
      />
      <Drawer.Screen
        name="Grupos"
        component={GruposScreen}
        options={{
          drawerIcon: ({ color, size }) => <Ionicons name="people-circle-outline" size={size} color={color} />,
          title: 'Grupos',
        }}
      />
      <Drawer.Screen
        name="CreateGrupo"
        component={CreateGrupoScreen}
        options={{ drawerItemStyle: { display: 'none' }, title: 'Novo grupo' }}
      />
      <Drawer.Screen
        name="EditGrupo"
        component={EditGrupoScreen}
        options={{ drawerItemStyle: { display: 'none' }, title: 'Editar grupo' }}
      />
      <Drawer.Screen
        name="Agendamentos"
        component={AgendamentosScreen}
        options={{
          drawerIcon: ({ color, size }) => <Ionicons name="calendar-outline" size={size} color={color} />,
          title: 'Agendamentos',
        }}
      />
      <Drawer.Screen
        name="CreateAgendamento"
        component={CreateAgendamentoScreen}
        options={{ drawerItemStyle: { display: 'none' }, title: 'Novo agendamento' }}
      />
      <Drawer.Screen
        name="EditAgendamento"
        component={EditAgendamentoScreen}
        options={{ drawerItemStyle: { display: 'none' }, title: 'Editar agendamento' }}
      />
      <Drawer.Screen
        name="Pagamentos"
        component={PagamentosScreen}
        options={{
          drawerIcon: ({ color, size }) => <Ionicons name="card-outline" size={size} color={color} />,
          title: 'Pagamentos',
        }}
      />
      <Drawer.Screen
        name="CreatePagamento"
        component={CreatePagamentoScreen}
        options={{ drawerItemStyle: { display: 'none' }, title: 'Novo pagamento' }}
      />
      <Drawer.Screen
        name="EditPagamento"
        component={EditPagamentoScreen}
        options={{ drawerItemStyle: { display: 'none' }, title: 'Editar pagamento' }}
      />
      <Drawer.Screen
        name="Sessoes"
        component={SessoesScreen}
        options={{
          drawerIcon: ({ color, size }) => <Ionicons name="flag-outline" size={size} color={color} />,
          title: 'Sessões',
        }}
      />
      <Drawer.Screen
        name="CreateSessao"
        component={CreateSessaoScreen}
        options={{ drawerItemStyle: { display: 'none' }, title: 'Nova sessão' }}
      />
      <Drawer.Screen
        name="EditSessao"
        component={EditSessaoScreen}
        options={{ drawerItemStyle: { display: 'none' }, title: 'Editar sessão' }}
      />
      <Drawer.Screen
        name="Avaliacoes"
        component={AvaliacoesScreen}
        options={{
          drawerIcon: ({ color, size }) => <Ionicons name="star-outline" size={size} color={color} />,
          title: 'Avaliações',
        }}
      />
      <Drawer.Screen
        name="CreateAvaliacao"
        component={CreateAvaliacaoScreen}
        options={{ drawerItemStyle: { display: 'none' }, title: 'Nova avaliação' }}
      />
      <Drawer.Screen
        name="EditAvaliacao"
        component={EditAvaliacaoScreen}
        options={{ drawerItemStyle: { display: 'none' }, title: 'Editar avaliação' }}
      />
    </Drawer.Navigator>
  );
};

export default DrawerNavigator;
