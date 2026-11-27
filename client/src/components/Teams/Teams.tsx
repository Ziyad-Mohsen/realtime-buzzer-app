import CreateTeamForm from "../CreateTeamForm/CreateTeamForm";
import PlayerCard from "../PlayerCard/PlayerCard";
import styles from "./Teams.module.css";
import { Room } from "../../../../server/types";
import { getTeams } from "../../lib/utils";

interface TeamsProps {
  roomState: Room;
}

export default function Teams({ roomState }: TeamsProps) {
  const teams = getTeams(roomState);

  return (
    <div className={`flex-col ${styles.teamsColumn}`}>
      <div className="flex-row">
        <h2>Teams</h2>
        <button className="btn btn-primary">Add Team</button>
      </div>
      <CreateTeamForm roomCode={roomState.roomCode} />
      <div className={styles.teamsContainer}>
        {Object.values(teams).map((team) => (
          <div
            key={team.name}
            className={styles.teamCard}
            style={
              {
                "--team-color": team.color || "var(--primary)",
              } as React.CSSProperties
            }
          >
            <h3 className="badge badge-primary">{team.name}</h3>
            <div className="flex-col">
              {team.players.length > 0 ? (
                team.players.map((player) => (
                  <PlayerCard
                    key={player.id}
                    player={player}
                    roomState={roomState}
                  />
                ))
              ) : (
                <div className={styles.noPlayers}>No players yet</div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
