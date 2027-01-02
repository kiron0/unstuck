#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n, p;
    cin >> n >> p;
    vector<int> from(n), to(n), home(n, -1), tents(p + 1);
    for (int i = 0; i < n; i++) cin >> from[i] >> to[i];
    for (int new_tent = 0; new_tent < n; new_tent++) {
        vector<int> comes_from(p + 1, -1), order;
        auto open = [&](int tent) {
            for (int place = from[tent]; place <= to[tent]; place++) {
                if (comes_from[place] != -1) continue;
                comes_from[place] = tent;
                order.push_back(place);
            }
        };
        open(new_tent);
        int best = order[0];
        for (size_t i = 0; i < order.size(); i++) {
            int place = order[i];
            if (tents[place] < tents[best]) best = place;
            for (int tent = 0; tent < new_tent; tent++) {
                if (home[tent] == place) open(tent);
            }
        }
        tents[best]++;
        while (true) {
            int tent = comes_from[best], before = home[tent];
            home[tent] = best;
            if (tent == new_tent) break;
            best = before;
        }
    }
    int noise = 0;
    for (int count : tents) noise += count * count;
    cout << noise << "\n";
}
