#include <iostream>
#include <map>
#include <vector>
using namespace std;

int a, b, m;
vector<vector<int>> friends;
vector<vector<int>> used;
vector<int> blue_room;
vector<bool> seen;

bool send(int red) {
    for (int s : friends[red]) {
        if (seen[s]) continue;
        seen[s] = true;
        if (blue_room[s] > 0) {
            blue_room[s]--;
            used[red][s]++;
            return true;
        }
        for (int other = 0; other < a; other++) {
            if (used[other][s] > 0 && send(other)) {
                used[other][s]--;
                used[red][s]++;
                return true;
            }
        }
    }
    return false;
}

int main() {
    cin >> a >> b >> m;
    map<int, vector<int>> exponents;
    for (int card = 0; card < a + b; card++) {
        int rest;
        cin >> rest;
        auto note = [&](int prime) {
            vector<int>& list = exponents[prime];
            list.resize(a + b);
            list[card]++;
        };
        for (int divisor = 2; divisor * divisor <= rest; divisor++) {
            while (rest % divisor == 0) {
                note(divisor);
                rest /= divisor;
            }
        }
        if (rest > 1) note(rest);
    }
    friends.resize(a);
    while (m--) {
        int r, s;
        cin >> r >> s;
        friends[r - 1].push_back(s - 1);
    }
    int moves = 0;
    for (auto& [prime, supply] : exponents) {
        used.assign(a, vector<int>(b));
        blue_room.assign(supply.begin() + a, supply.end());
        for (int red = 0; red < a; red++) {
            for (int unit = 0; unit < supply[red]; unit++) {
                seen.assign(b, false);
                moves += send(red);
            }
        }
    }
    cout << moves << "\n";
}
