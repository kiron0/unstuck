#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

vector<vector<int>> near_huts;

vector<int> distances_from(int start) {
    vector<int> distances(near_huts.size(), -1), waiting = {start};
    distances[start] = 0;
    for (size_t i = 0; i < waiting.size(); i++) {
        int hut = waiting[i];
        for (int next : near_huts[hut]) {
            if (distances[next] >= 0) continue;
            distances[next] = distances[hut] + 1;
            waiting.push_back(next);
        }
    }
    return distances;
}

int farthest(const vector<int>& distances) {
    return max_element(distances.begin(), distances.end()) - distances.begin();
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    near_huts.resize(n + 1);
    for (int i = 1; i < n; i++) {
        int a, b;
        cin >> a >> b;
        near_huts[a].push_back(b);
        near_huts[b].push_back(a);
    }

    vector<int> first = distances_from(farthest(distances_from(1)));
    vector<int> second = distances_from(farthest(first));
    for (int i = 1; i <= n; i++) cout << (i > 1 ? " " : "") << max(first[i], second[i]);
    cout << "\n";
}
