#include <iostream>
#include <utility>
#include <vector>
using namespace std;

int main() {
    int n, m;
    cin >> n >> m;
    vector<int> from(m), to(m), type(m), surplus(n + 1);
    vector<vector<int>> around(n + 1);
    for (int i = 0; i < m; i++) {
        cin >> from[i] >> to[i] >> type[i];
        around[from[i]].push_back(i);
        around[to[i]].push_back(i);
        surplus[from[i]]++;
        surplus[to[i]]--;
    }

    vector<int> line{from[0]}, seen(n + 1);
    seen[from[0]] = 1;
    for (size_t i = 0; i < line.size(); i++) {
        for (int street : around[line[i]]) {
            for (int next : {from[street], to[street]}) {
                if (!seen[next]) {
                    seen[next] = 1;
                    line.push_back(next);
                }
            }
        }
    }
    bool possible = true;
    for (int place = 1; place <= n; place++) {
        if (surplus[place] % 2 != 0 || (!seen[place] && !around[place].empty())) possible = false;
    }

    auto repair = [&](int start) {
        vector<int> reached_by(n + 1, -1), waiting{start};
        reached_by[start] = m;
        for (size_t i = 0; i < waiting.size(); i++) {
            int place = waiting[i];
            if (surplus[place] < 0) {
                surplus[start] -= 2;
                surplus[place] += 2;
                while (place != start) {
                    int street = reached_by[place];
                    place = from[street];
                    swap(from[street], to[street]);
                }
                return true;
            }
            for (int street : around[place]) {
                if (from[street] != place || type[street] == 1 || reached_by[to[street]] != -1) continue;
                reached_by[to[street]] = street;
                waiting.push_back(to[street]);
            }
        }
        return false;
    };
    for (int place = 1; place <= n && possible; place++) {
        while (possible && surplus[place] > 0) possible = repair(place);
    }
    cout << (possible ? "yes" : "no") << "\n";
}
