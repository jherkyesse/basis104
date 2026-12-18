export interface SimulationRequest {
  [key: string]: unknown;
  select: boolean;
  createUser: string;
  submitDt: string;
  tech: string;
  fromOpeNo: string;
  toOpeNo: string;
  remark: string;
  requestId: string;
  priority: number;
  option1: string;
  option2: string;
  option3: string;
  option4: string;
  option5: string;
  option6: string;
  option7: string;
  option8: string;
  option9: string;
}

const users = ['WCFANGC', 'JHERK', 'AMYLIN', 'KEVINW', 'TOMCHEN'];
const techs = ['N05', 'N07', 'N16', 'N28'];

function pad(value: number, length = 2) {
  return String(value).padStart(length, '0');
}

/** Deterministic sample rows: the same index always gives the same row. */
export function createSimulationRequests(
  count: number,
  start = 0,
): SimulationRequest[] {
  return Array.from({ length: count }, (_, offset) => {
    const index = start + offset;
    const date = new Date(Date.UTC(2020, 0, 1, 9, 28, 0) + index * 3_607_000);
    return {
      select: false,
      createUser: users[index % users.length],
      submitDt: `${date.getUTCFullYear()}/${pad(date.getUTCMonth() + 1)}/${pad(
        date.getUTCDate(),
      )} ${pad(date.getUTCHours())}:${pad(date.getUTCMinutes())}:${pad(
        date.getUTCSeconds(),
      )}`,
      tech: techs[(index * 7) % techs.length],
      fromOpeNo: `${pad(index % 10, 4)}.000`,
      toOpeNo: '9000.000',
      remark: index % 11 === 0 ? 'urgent' : '',
      requestId: `NTO_${20202 + index}`,
      priority: (index * 37) % 100,
      option1: 'op1',
      option2: 'op2',
      option3: 'op3',
      option4: 'op4',
      option5: 'op5',
      option6: 'op6',
      option7: 'op7',
      option8: 'op8',
      option9: 'op9',
    };
  });
}

export const simulationRequestHeaderList = [
  'createUser',
  'submitDt',
  'tech',
  'fromOpeNo',
  'toOpeNo',
  'remark',
  'requestId',
  'option2',
  'option3',
  'option4',
  'option5',
  'option6',
  'option7',
  'option8',
  'option9',
];
