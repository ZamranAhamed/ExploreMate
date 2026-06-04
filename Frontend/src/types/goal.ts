export type GoalStatus = 'in-progress' | 'completed' | 'planned';

export type TravelGoal = {
  id: string;
  title: string;
  description: string;
  deadline: string;
  status: GoalStatus;
  progress: number;
  tasks: {
    id: string;
    text: string;
    completed: boolean;
  }[];
};
