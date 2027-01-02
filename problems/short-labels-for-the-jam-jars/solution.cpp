#include <array>
#include <iostream>
#include <queue>
#include <string>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<array<int, 26>> children(1);
    vector<int> above(1), depth(1);
    vector<bool> is_name(1);
    string name;
    while (n--) {
        cin >> name;
        int node = 0;
        for (char letter : name) {
            int next = children[node][letter - 'a'];
            if (next == 0) {
                next = int(children.size());
                children[node][letter - 'a'] = next;
                children.push_back({});
                above.push_back(node);
                depth.push_back(depth[node] + 1);
                is_name.push_back(false);
            }
            node = next;
        }
        is_name[node] = true;
    }
    vector<priority_queue<int>> heaps(children.size());
    for (int node = int(children.size()) - 1; node > 0; node--) {
        auto& heap = heaps[node];
        auto& other = heaps[above[node]];
        if (!is_name[node]) heap.pop();
        heap.push(depth[node]);
        if (heap.size() > other.size()) swap(heap, other);
        for (; !heap.empty(); heap.pop()) other.push(heap.top());
    }
    long long letters = 0;
    for (; !heaps[0].empty(); heaps[0].pop()) letters += heaps[0].top();
    cout << letters << "\n";
}
