#include <bits/stdc++.h>
using namespace std;

vector<int> above;

int find_group(int place) {
    while (above[place] != place) place = above[place] = above[above[place]];
    return place;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int rows, cols;
    cin >> rows >> cols;
    int size = rows * cols;
    vector<int> heights(size);
    for (int& height : heights) cin >> height;

    vector<array<int, 3>> pairs;
    for (int place = 0; place < size; place++) {
        if (place % cols < cols - 1) pairs.push_back({abs(heights[place] - heights[place + 1]), place, place + 1});
        if (place + cols < size) pairs.push_back({abs(heights[place] - heights[place + cols]), place, place + cols});
    }
    sort(pairs.begin(), pairs.end());

    above.resize(size);
    iota(above.begin(), above.end(), 0);
    int limit = 0;
    for (auto [steep, one, other] : pairs) {
        if (find_group(0) == find_group(size - 1)) break;
        above[find_group(one)] = find_group(other);
        limit = steep;
    }

    vector<vector<int>> allowed(size);
    for (auto [steep, one, other] : pairs) {
        if (steep > limit) break;
        allowed[one].push_back(other);
        allowed[other].push_back(one);
    }
    vector<int> steps(size, -1), order = {0};
    steps[0] = 0;
    for (size_t i = 0; i < order.size(); i++) {
        for (int next : allowed[order[i]]) {
            if (steps[next] >= 0) continue;
            steps[next] = steps[order[i]] + 1;
            order.push_back(next);
        }
    }
    cout << limit << ' ' << steps[size - 1] << '\n';
}
