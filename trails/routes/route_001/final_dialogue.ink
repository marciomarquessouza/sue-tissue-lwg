// Simple branching scene in ink
VAR has_key = false

-> start

=== start ===
#character:player
You stand in front of a locked iron door.
{ has_key:
    * [Unlock the door] -> open_door
- else:
    * [Search the coat rack] -> search_rack
    * [Knock loudly] -> knock
}

=== search_rack ===
~ has_key = true
#character:player
You find a brass key tucked inside a sleeve. # SOUND: key_jingle
-> start

=== knock ===
#character:player
Nothing answers except a faint draft.
-> start

=== open_door ===
#character:player
The lock clicks open. Beyond it, warm light spills down a staircase.
-> END