#include <bits/stdc++.h>
using namespace std;

vector<vector<pair<int, int>>> roads;
vector<vector<pair<int, int>>> hubs;
vector<int> from, amount;
vector<bool> done;

vector<pair<int, int>> walk(int start) {
    vector<pair<int, int>> piece = {{start, 0}};
    from[start] = -1;
    for (size_t i = 0; i < piece.size(); i++) {
        auto [village, way] = piece[i];
        amount[village] = 1;
        for (auto [next, length] : roads[village]) {
            if (done[next] || next == from[village]) continue;
            from[next] = village;
            piece.push_back({next, way + length});
        }
    }
    return piece;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, q;
    cin >> n >> q;
    roads.resize(n + 1);
    hubs.resize(n + 1);
    from.resize(n + 1);
    amount.resize(n + 1);
    done.resize(n + 1);
    for (int i = 1; i < n; i++) {
        int one, other, length;
        cin >> one >> other >> length;
        roads[one].push_back({other, length});
        roads[other].push_back({one, length});
    }

    vector<int> starts = {1};
    while (!starts.empty()) {
        auto piece = walk(starts.back());
        starts.pop_back();
        int i = piece.size() - 1;
        while (2 * amount[piece[i].first] < (int)piece.size()) {
            amount[from[piece[i].first]] += amount[piece[i].first];
            i--;
        }
        int middle = piece[i].first;
        for (auto [village, way] : walk(middle)) hubs[village].push_back({middle, way});
        done[middle] = true;
        for (auto [next, length] : roads[middle]) {
            if (!done[next]) starts.push_back(next);
        }
    }

    vector<int> best(n + 1, 1e9);
    for (auto [hub, way] : hubs[1]) best[hub] = min(best[hub], way);
    while (q--) {
        int kind, village;
        cin >> kind >> village;
        int nearest = 2e9;
        for (auto [hub, way] : hubs[village]) {
            if (kind == 1) best[hub] = min(best[hub], way);
            else nearest = min(nearest, best[hub] + way);
        }
        if (kind == 2) cout << nearest << '\n';
    }
}
