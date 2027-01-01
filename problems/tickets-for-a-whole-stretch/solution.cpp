#include <functional>
#include <iostream>
#include <queue>
#include <vector>
using namespace std;

int size_of_tree = 1;
vector<vector<pair<int, long long>>> links;

int upper(int block) {
    return block < size_of_tree ? block + size_of_tree * 2 : block;
}

vector<int> blocks(int left, int right) {
    vector<int> found;
    int low = left - 1 + size_of_tree, high = right + size_of_tree;
    while (low < high) {
        if (low % 2 == 1) found.push_back(low++);
        if (high % 2 == 1) found.push_back(--high);
        low /= 2;
        high /= 2;
    }
    return found;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q, start;
    cin >> n >> q >> start;
    while (size_of_tree < n) size_of_tree *= 2;
    links.resize(size_of_tree * 3);

    for (int block = 1; block < size_of_tree; block++) {
        for (int half : {block * 2, block * 2 + 1}) {
            links[block].push_back({half, 0});
            links[upper(half)].push_back({upper(block), 0});
        }
    }

    for (int i = 0; i < q; i++) {
        int form, town, left, right;
        long long price;
        cin >> form >> town >> left >> right >> price;
        town += size_of_tree - 1;
        for (int block : blocks(left, right)) {
            if (form == 1) links[town].push_back({block, price});
            else links[upper(block)].push_back({town, price});
        }
    }

    vector<long long> prices(size_of_tree * 3, -1);
    priority_queue<pair<long long, int>, vector<pair<long long, int>>, greater<>> waiting;
    prices[start + size_of_tree - 1] = 0;
    waiting.push({0, start + size_of_tree - 1});
    while (!waiting.empty()) {
        auto [price, place] = waiting.top();
        waiting.pop();
        if (price > prices[place]) continue;
        for (auto [target, cost] : links[place]) {
            long long total = price + cost;
            if (prices[target] >= 0 && prices[target] <= total) continue;
            prices[target] = total;
            waiting.push({total, target});
        }
    }

    for (int i = 0; i < n; i++) cout << (i ? " " : "") << prices[size_of_tree + i];
    cout << "\n";
}
